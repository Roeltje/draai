import type {
  Mood,
  RecordItem,
  Season,
  SelectionPreferences,
  WeatherState,
} from "./types.ts";
import { DEFAULT_SIDE_TIMER_SETTINGS } from "./sideTimer.ts";
import {
  DEFAULT_GENRE_MOODS,
  DEFAULT_STYLE_MOODS,
  DEFAULT_WEATHER_MOODS,
} from "./moodDefaults.ts";
export {
  DEFAULT_GENRE_MOODS,
  DEFAULT_STYLE_MOODS,
  DEFAULT_WEATHER_MOODS,
} from "./moodDefaults.ts";
export const MOODS: Mood[] = [
  "alles",
  "rust",
  "warm",
  "energie",
  "avontuur",
  "nostalgie",
  "weemoed",
];
export const MOOD_LABELS: Record<Mood, string> = {
  alles: "verras me",
  rust: "rustig",
  warm: "knus",
  energie: "energiek",
  avontuur: "avontuurlijk",
  nostalgie: "nostalgisch",
  weemoed: "mijmerend",
};
export const SEASONS: Season[] = [
  "lente",
  "zomer",
  "herfst",
  "winter",
  "kerst",
];
export const DEFAULT_WEATHER_THRESHOLDS = { coldBelow: 10, warmFrom: 22 };
// Precipitation at or below this temperature counts as snow instead of rain.
// A station gauge has no snow sensor, so this is an estimate.
export const SNOW_MAX_TEMPERATURE = 1;
export const WEATHER_WEIGHT = 1.6;
export const DEFAULT_PREFERENCES: SelectionPreferences = {
  genreMoods: DEFAULT_GENRE_MOODS,
  styleMoods: DEFAULT_STYLE_MOODS,
  weatherMoods: DEFAULT_WEATHER_MOODS,
  weatherThresholds: DEFAULT_WEATHER_THRESHOLDS,
  sideTimer: DEFAULT_SIDE_TIMER_SETTINGS,
};
export function seasonToday(now: number): {
  season: Season;
  christmas: boolean;
} {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Europe/Amsterdam",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(now);
  const month = Number(parts.find((p) => p.type === "month")!.value),
    day = Number(parts.find((p) => p.type === "day")!.value);
  return {
    season:
      month >= 3 && month <= 5
        ? "lente"
        : month >= 6 && month <= 8
          ? "zomer"
          : month >= 9 && month <= 11
            ? "herfst"
            : "winter",
    christmas:
      month === 12 || (month === 11 && day >= 15) || (month === 1 && day <= 6),
  };
}
export function recordSeasons(record: RecordItem): {
  seasons: Season[];
  inferred: boolean;
} {
  if (record.seasons !== undefined)
    return { seasons: record.seasons, inferred: false };
  const christmas =
    /(?:\bchristmas\b|\bxmas\b|\bkerst(?:mis|muziek)?\b|\bno[eë]l\b)/i.test(
      [record.title, ...record.styles].join(" "),
    );
  return { seasons: christmas ? ["kerst"] : [], inferred: christmas };
}
export function selectionFactors(
  record: RecordItem,
  mood: Mood,
  prefs: SelectionPreferences,
  weather: WeatherState,
  now: number,
  options: { useWeather: boolean; useSeasons: boolean; useGenreMoods: boolean },
) {
  const reasons: string[] = [];
  let weight = 1;
  const seasons = recordSeasons(record);
  const today = seasonToday(now);
  const blocked =
    options.useSeasons && seasons.seasons.includes("kerst") && !today.christmas;
  if (options.useSeasons && seasons.seasons.length && !blocked) {
    const matches =
      seasons.seasons.includes(today.season) ||
      (seasons.seasons.includes("kerst") && today.christmas);
    weight *= matches ? 1.25 : 0.65;
    reasons.push(
      `${seasons.inferred ? "Kerstregel op basis van titel/stijl" : "Jouw seizoenslabel"}: ${matches ? "past bij deze periode" : "buiten het seizoen, daarom minder gewicht"}.`,
    );
  }
  const matches = (names: string[], name: string) =>
    names.some(
      (candidate) =>
        candidate.trim().toLocaleLowerCase() ===
        name.trim().toLocaleLowerCase(),
    );
  const styleRules = options.useGenreMoods
    ? (prefs.styleMoods ?? []).filter((rule) =>
        matches(
          record.styles.map((style) => style.replace(/\s+/g, " ")),
          rule.style.replace(/\s+/g, " "),
        ),
      )
    : [];
  const genreRules =
    options.useGenreMoods && !styleRules.length
      ? prefs.genreMoods.filter((rule) => matches(record.genres, rule.genre))
      : [];
  // A matching empty style override intentionally prevents genre fallback.
  // A mood counts when at least half of the matched rules carry it, so one
  // side style does not give a record every mood of its other styles.
  const rules = styleRules.length ? styleRules : genreRules;
  const effective = record.tags.length
    ? record.tags
    : MOODS.filter(
        (m) =>
          rules.filter((rule) => rule.moods.includes(m)).length * 2 >=
            rules.length && rules.length > 0,
      );
  const matchesMood = mood !== "alles" && effective.includes(mood);
  if (matchesMood) {
    weight *= record.tags.length ? 2 : 1.4;
    const label = MOOD_LABELS[mood];
    reasons.push(
      record.tags.length
        ? `Past bij ‘${label}’ door jouw sfeerlabel.`
        : `Past bij ‘${label}’ door jouw ${styleRules.length ? "stijl" : "genre"}-stemmingskoppeling.`,
    );
  }
  const conditions = options.useWeather
    ? weatherConditions(prefs, weather, now)
    : [];
  const weatherMoods = conditions.flatMap(
    (condition) => prefs.weatherMoods[condition] ?? [],
  );
  if (weatherMoods.some((m) => effective.includes(m))) {
    weight *= WEATHER_WEIGHT;
    reasons.push(
      `Een verse stationsmeting (${conditions.map((c) => WEATHER_LABELS[c]).join(", ")}) past bij jouw weer-stemmingskoppeling; telt ${WEATHER_WEIGHT.toLocaleString("nl-NL")}× mee.`,
    );
  }
  return { weight, blocked, reasons, matchesMood };
}
const WEATHER_LABELS: Record<WeatherCondition, string> = {
  rain: "regen",
  snow: "sneeuw",
  cold: "kou",
  warm: "warmte",
};
export type WeatherCondition = "rain" | "snow" | "cold" | "warm";
// Conditions from a fresh station reading; snow replaces rain when it freezes.
export function weatherConditions(
  prefs: SelectionPreferences,
  weather: WeatherState,
  now: number,
): WeatherCondition[] {
  if (
    weather.status !== "fresh" ||
    !weather.observedAt ||
    now - Date.parse(weather.observedAt) > 30 * 60000 ||
    now - Date.parse(weather.observedAt) < -5 * 60000
  )
    return [];
  const thresholds = prefs.weatherThresholds ?? DEFAULT_WEATHER_THRESHOLDS;
  const conditions: WeatherCondition[] = [];
  const t = weather.temperature;
  if (weather.rainRate !== null && weather.rainRate > 0)
    conditions.push(t !== null && t <= SNOW_MAX_TEMPERATURE ? "snow" : "rain");
  if (t !== null && t < thresholds.coldBelow) conditions.push("cold");
  if (t !== null && t >= thresholds.warmFrom) conditions.push("warm");
  return conditions;
}
