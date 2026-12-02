import test from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import {
  WEATHER_WEIGHT,
  recordSeasons,
  seasonToday,
  selectionFactors,
  weatherConditions,
  DEFAULT_PREFERENCES,
} from "../shared/selection.ts";
import { demoRecords } from "../server/demo.ts";
import { Service } from "../server/service.ts";
import { buildApp } from "../server/app.ts";
import type {
  SelectionPreferences,
  WeatherState,
  RecordItem,
} from "../shared/types.ts";
const now = Date.parse("2026-07-01T12:00:00Z");
const record = () => demoRecords(new Date(now).toISOString())[0];
const config = () => ({
  dataDir: mkdtempSync(join(tmpdir(), "draai-selection-")),
  username: "fixture",
  stationId: "FIXTURE",
});
const weather: WeatherState = {
  status: "fresh",
  stationId: "FIXTURE",
  observedAt: new Date(now).toISOString(),
  temperature: 8,
  rainRate: 1,
  windSpeed: null,
  message: "",
};
const prefs: SelectionPreferences = {
  genreMoods: [{ genre: "Rock", moods: ["nostalgie"] }],
  weatherMoods: { rain: ["nostalgie"], cold: ["nostalgie"], warm: ["warm"] },
};
const options = { useWeather: true, useSeasons: true, useGenreMoods: true };

test("Christmas window crosses the Amsterdam year boundary and inference has explicit overrides", () => {
  for (const day of ["2026-11-15", "2026-12-25", "2027-01-06"])
    assert.equal(seasonToday(Date.parse(`${day}T12:00:00Z`)).christmas, true);
  for (const day of ["2026-11-14", "2027-01-07", "2026-07-01"])
    assert.equal(seasonToday(Date.parse(`${day}T12:00:00Z`)).christmas, false);
  assert.equal(seasonToday(Date.parse("2026-11-14T23:30:00Z")).christmas, true);
  const r: RecordItem = { ...record(), title: "A Christmas Album", tags: [] };
  assert.deepEqual(recordSeasons(r), { seasons: ["kerst"], inferred: true });
  assert.equal(
    selectionFactors(r, "alles", prefs, weather, now, options).blocked,
    true,
  );
  r.seasons = [];
  assert.equal(
    selectionFactors(r, "alles", prefs, weather, now, options).blocked,
    false,
  );
  delete r.seasons;
  r.title = "Holiday Memories";
  assert.equal(recordSeasons(r).inferred, false);
});

test("personal season labels lower out-of-season weight and can be switched off", () => {
  const r = { ...record(), tags: [], seasons: ["winter"] as const };
  const winter = { ...r, seasons: ["winter" as const] };
  assert.equal(
    selectionFactors(winter, "alles", prefs, weather, now, options).weight,
    0.65,
  );
  assert.equal(
    selectionFactors(winter, "alles", prefs, weather, now, {
      ...options,
      useSeasons: false,
    }).weight,
    1,
  );
});

test("manual moods override genre moods and only fresh weather contributes a bounded personal weight", () => {
  const r = { ...record(), tags: [], genres: ["rock"] };
  const fresh = selectionFactors(r, "nostalgie", prefs, weather, now, options);
  assert.equal(fresh.weight, 1.4 * WEATHER_WEIGHT);
  assert.match(fresh.reasons.join(" "), /genre-stemmingskoppeling/);
  // Rain + cold together still contribute only one small weather weight.
  assert.equal(
    selectionFactors(
      r,
      "nostalgie",
      prefs,
      { ...weather, temperature: 25 },
      now,
      options,
    ).weight,
    fresh.weight,
  );
  assert.equal(
    selectionFactors(
      r,
      "nostalgie",
      prefs,
      { ...weather, status: "stale" },
      now,
      options,
    ).weight,
    1.4,
  );
  assert.equal(
    selectionFactors(
      r,
      "nostalgie",
      prefs,
      { ...weather, observedAt: new Date(now - 31 * 60000).toISOString() },
      now,
      options,
    ).weight,
    1.4,
  );
  assert.equal(
    selectionFactors(r, "nostalgie", prefs, weather, now, {
      ...options,
      useWeather: false,
    }).weight,
    1.4,
  );
  assert.equal(
    selectionFactors(
      { ...r, tags: ["rust"] },
      "nostalgie",
      prefs,
      weather,
      now,
      options,
    ).weight,
    1,
  );
  assert.equal(
    selectionFactors(
      { ...r, tags: ["nostalgie"] },
      "nostalgie",
      prefs,
      weather,
      now,
      options,
    ).weight,
    2 * WEATHER_WEIGHT,
  );
  assert.equal(
    selectionFactors(r, "nostalgie", prefs, weather, now, {
      ...options,
      useGenreMoods: false,
    }).weight,
    1,
  );
});

test("Christmas automatic filter never blocks an explicit collection pick or whole-year override", async () => {
  const c = config();
  const service = new Service(c, { now: () => now, random: () => 0 });
  try {
    const first = service.store.record("demo-1")!;
    service.store.put({ ...first, title: "Christmas Test" });
    service.select();
    assert.notEqual(service.state().selection!.record.id, first.id);
    service.select("alles", false, first.id);
    assert.equal(service.state().selection!.record.id, first.id);
    assert.deepEqual(service.state().selection!.reasons, [
      "Zelf uit je collectie gekozen.",
    ]);
    service.patch(first.id, { seasons: [] });
    assert.deepEqual(
      recordSeasons(service.store.record(first.id)!).seasons,
      [],
    );
    service.patch(first.id, { seasons: null });
    assert.equal(recordSeasons(service.store.record(first.id)!).inferred, true);
    service.patch(first.id, { excluded: true });
    assert.throws(
      () => service.select("alles", false, first.id),
      /Geen geschikte/,
    );
  } finally {
    await service.close();
    rmSync(c.dataDir, { recursive: true, force: true });
  }
});

test("preferences and nostalgia persist; API rejects malformed mappings and supports season reset", async () => {
  const c = config();
  const { app } = await buildApp(c, { now: () => now }, { schedule: false });
  try {
    assert.deepEqual(
      (await app.inject("/api/state")).json().preferences,
      DEFAULT_PREFERENCES,
    );
    const result = await app.inject({
      method: "PATCH",
      url: "/api/preferences",
      payload: prefs,
    });
    assert.equal(result.statusCode, 200);
    for (const invalid of [
      { ...prefs, extra: true },
      { ...prefs, weatherMoods: { rain: ["alles"], cold: [], warm: [] } },
      {
        ...prefs,
        genreMoods: [
          { genre: "Rock", moods: [] },
          { genre: "rock", moods: [] },
        ],
      },
      { ...prefs, genreMoods: [{ genre: "", moods: [] }] },
    ])
      assert.equal(
        (
          await app.inject({
            method: "PATCH",
            url: "/api/preferences",
            payload: invalid,
          })
        ).statusCode,
        400,
      );
    assert.equal(
      (
        await app.inject({
          method: "PATCH",
          url: "/api/records/demo-1",
          payload: { tags: ["nostalgie"], seasons: ["kerst"] },
        })
      ).statusCode,
      200,
    );
    const reset = await app.inject({
      method: "PATCH",
      url: "/api/records/demo-1",
      payload: { seasons: null },
    });
    assert.equal(reset.statusCode, 200);
    assert.equal(reset.json().records[0].seasons, undefined);
    assert.equal(
      (
        await app.inject({
          method: "POST",
          url: "/api/select",
          payload: {
            mood: "nostalgie",
            useGenreMoods: true,
            useSeasons: false,
            useWeather: true,
          },
        })
      ).statusCode,
      200,
    );
    await app.close();
    const reopened = new Service(c);
    try {
      assert.deepEqual(reopened.preferences(), {
        ...prefs,
        styleMoods: DEFAULT_PREFERENCES.styleMoods,
        weatherThresholds: DEFAULT_PREFERENCES.weatherThresholds,
        sideTimer: DEFAULT_PREFERENCES.sideTimer,
      });
      assert.deepEqual(reopened.store.record("demo-1")!.tags, ["nostalgie"]);
    } finally {
      await reopened.close();
    }
  } finally {
    await app.close();
    rmSync(c.dataDir, { recursive: true, force: true });
  }
});

test("a chosen mood only draws from matching records and says so when nothing matches", async () => {
  const c = config();
  try {
    for (const random of [0, 0.5, 0.99]) {
      const service = new Service(c, { now: () => now, random: () => random });
      try {
        service.select("rust");
        const chosen = service.state().selection!;
        assert.ok(chosen.record.tags.includes("rust"), chosen.record.title);
        assert.match(chosen.reasons.join(" "), /Past bij ‘rustig’/);
        // No demo record is wistful, so the whole collection stays in.
        service.select("weemoed");
        assert.match(
          service.state().selection!.reasons.join(" "),
          /Geen beschikbare plaat past bij ‘mijmerend’/,
        );
      } finally {
        await service.close();
      }
    }
  } finally {
    rmSync(c.dataDir, { recursive: true, force: true });
  }
});

test("precipitation at or below 1 °C counts as snow instead of rain", () => {
  const snowy: SelectionPreferences = {
    genreMoods: [],
    weatherMoods: { rain: [], cold: [], warm: [], snow: ["warm"] },
  };
  const at = (temperature: number | null, rainRate = 1) =>
    weatherConditions(snowy, { ...weather, temperature, rainRate }, now);
  assert.deepEqual(at(1), ["snow", "cold"]);
  assert.deepEqual(at(1.1), ["rain", "cold"]);
  assert.deepEqual(at(-3, 0), ["cold"]);
  assert.deepEqual(at(null), ["rain"]);
  const r = { ...record(), tags: ["warm" as const] };
  assert.equal(
    selectionFactors(
      r,
      "alles",
      snowy,
      { ...weather, temperature: 0 },
      now,
      options,
    ).weight,
    WEATHER_WEIGHT,
  );
  assert.equal(
    selectionFactors(r, "alles", snowy, weather, now, options).weight,
    1,
  );
  // Preferences saved before snow existed simply skip it.
  const { snow: _, ...older } = snowy.weatherMoods;
  assert.equal(
    selectionFactors(
      r,
      "alles",
      { ...snowy, weatherMoods: older },
      { ...weather, temperature: 0 },
      now,
      options,
    ).weight,
    1,
  );
});

test("a style mood counts only when at least half of the matched styles carry it", () => {
  const r = {
    ...record(),
    tags: [],
    genres: ["Electronic"],
    styles: ["Downtempo", "Synth-pop", "Dream Pop"],
  };
  const p: SelectionPreferences = {
    genreMoods: [{ genre: "Electronic", moods: ["energie"] }],
    styleMoods: [
      { style: "Downtempo", moods: ["rust"] },
      { style: "Synth-pop", moods: ["nostalgie", "energie"] },
      { style: "Dream Pop", moods: ["rust", "weemoed"] },
    ],
    weatherMoods: { rain: [], cold: [], warm: [] },
  };
  const matches = (mood: "rust" | "energie" | "weemoed") =>
    selectionFactors(r, mood, p, weather, now, options).matchesMood;
  assert.equal(matches("rust"), true);
  assert.equal(matches("energie"), false);
  assert.equal(matches("weemoed"), false);
  // Exactly half is enough.
  assert.equal(
    selectionFactors(
      { ...r, styles: ["Downtempo", "Dream Pop"] },
      "weemoed",
      p,
      weather,
      now,
      options,
    ).matchesMood,
    true,
  );
});
