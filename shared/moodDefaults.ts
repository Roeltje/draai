import type { Mood, SelectionPreferences } from "./types.ts";
import { ADDED_STYLE_MOODS } from "./moodDefaultsAdded.ts";

// Adapted from docs/voorstellen/draai-mapping.concept.json: existing moods at >= 0.5.
// Mood arrays are editable suggestions; concept weights and metadata are not used.
export const CONCEPT_GENRE_MOODS: SelectionPreferences["genreMoods"] = [
  {
    genre: "Blues",
    moods: ["warm", "nostalgie"],
  },
  {
    genre: "Children's",
    moods: ["nostalgie"],
  },
  {
    genre: "Classical",
    moods: ["rust"],
  },
  {
    genre: "Electronic",
    moods: ["energie", "avontuur"],
  },
  {
    genre: "Folk, World, & Country",
    moods: ["rust", "warm", "nostalgie"],
  },
  {
    genre: "Funk / Soul",
    moods: ["warm", "energie"],
  },
  {
    genre: "Hip Hop",
    moods: ["energie"],
  },
  {
    genre: "Jazz",
    moods: ["rust", "warm", "avontuur"],
  },
  {
    genre: "Latin",
    moods: ["energie", "warm"],
  },
  {
    genre: "Pop",
    moods: ["energie", "nostalgie"],
  },
  {
    genre: "Reggae",
    moods: ["warm", "rust"],
  },
  {
    genre: "Rock",
    moods: ["energie", "nostalgie"],
  },
  {
    genre: "Stage & Screen",
    moods: ["nostalgie"],
  },
];

export const CONCEPT_STYLE_MOODS: NonNullable<
  SelectionPreferences["styleMoods"]
> = [
  {
    style: "Ambient",
    moods: ["rust"],
  },
  {
    style: "Downtempo",
    moods: ["rust"],
  },
  {
    style: "Trip Hop",
    moods: ["rust"],
  },
  {
    style: "IDM",
    moods: ["avontuur"],
  },
  {
    style: "Experimental",
    moods: ["avontuur"],
  },
  {
    style: "Krautrock",
    moods: ["avontuur"],
  },
  {
    style: "Minimal",
    moods: ["rust"],
  },
  {
    style: "House",
    moods: ["energie"],
  },
  {
    style: "Deep House",
    moods: ["energie"],
  },
  {
    style: "Techno",
    moods: ["energie"],
  },
  {
    style: "Drum n Bass",
    moods: ["energie"],
  },
  {
    style: "Electro",
    moods: ["energie"],
  },
  {
    style: "Synth-pop",
    moods: ["nostalgie", "energie"],
  },
  {
    style: "New Wave",
    moods: ["nostalgie", "energie"],
  },
  {
    style: "Italo-Disco",
    moods: ["nostalgie", "energie"],
  },
  {
    style: "Disco",
    moods: ["energie"],
  },
  {
    style: "Hi NRG",
    moods: ["energie"],
  },
  {
    style: "Cool Jazz",
    moods: ["rust", "warm"],
  },
  {
    style: "Modal",
    moods: ["avontuur"],
  },
  {
    style: "Hard Bop",
    moods: ["energie", "warm"],
  },
  {
    style: "Bop",
    moods: ["energie"],
  },
  {
    style: "Soul-Jazz",
    moods: ["warm", "energie"],
  },
  {
    style: "Free Jazz",
    moods: ["avontuur"],
  },
  {
    style: "Fusion",
    moods: ["energie", "avontuur"],
  },
  {
    style: "Jazz-Funk",
    moods: ["energie", "warm"],
  },
  {
    style: "Acid Jazz",
    moods: ["energie"],
  },
  {
    style: "Smooth Jazz",
    moods: ["rust"],
  },
  {
    style: "Swing",
    moods: ["nostalgie", "energie"],
  },
  {
    style: "Big Band",
    moods: ["nostalgie"],
  },
  {
    style: "Lounge",
    moods: ["rust", "warm"],
  },
  {
    style: "Exotica",
    moods: ["avontuur"],
  },
  {
    style: "Easy Listening",
    moods: ["rust", "nostalgie"],
  },
  {
    style: "Bossa Nova",
    moods: ["rust", "warm"],
  },
  {
    style: "Samba",
    moods: ["energie"],
  },
  {
    style: "Salsa",
    moods: ["energie"],
  },
  {
    style: "Cumbia",
    moods: ["energie"],
  },
  {
    style: "Afrobeat",
    moods: ["energie", "avontuur"],
  },
  {
    style: "Highlife",
    moods: ["warm"],
  },
  {
    style: "Soul",
    moods: ["warm"],
  },
  {
    style: "Funk",
    moods: ["energie"],
  },
  {
    style: "Rhythm & Blues",
    moods: ["warm", "nostalgie", "energie"],
  },
  {
    style: "Gospel",
    moods: ["warm"],
  },
  {
    style: "Neo Soul",
    moods: ["warm", "rust"],
  },
  {
    style: "Northern Soul",
    moods: ["energie", "nostalgie"],
  },
  {
    style: "Psychedelic Rock",
    moods: ["avontuur"],
  },
  {
    style: "Prog Rock",
    moods: ["avontuur"],
  },
  {
    style: "Space Rock",
    moods: ["avontuur"],
  },
  {
    style: "Dream Pop",
    moods: ["rust"],
  },
  {
    style: "Hard Rock",
    moods: ["energie"],
  },
  {
    style: "Heavy Metal",
    moods: ["energie"],
  },
  {
    style: "Doom Metal",
    moods: ["avontuur"],
  },
  {
    style: "Punk",
    moods: ["energie"],
  },
  {
    style: "Hardcore",
    moods: ["energie"],
  },
  {
    style: "Post-Punk",
    moods: ["energie"],
  },
  {
    style: "Grunge",
    moods: ["energie", "nostalgie"],
  },
  {
    style: "Indie Rock",
    moods: ["energie"],
  },
  {
    style: "Indie Pop",
    moods: ["energie"],
  },
  {
    style: "Alternative Rock",
    moods: ["energie"],
  },
  {
    style: "Garage Rock",
    moods: ["energie"],
  },
  {
    style: "Classic Rock",
    moods: ["nostalgie", "energie"],
  },
  {
    style: "Blues Rock",
    moods: ["energie", "warm"],
  },
  {
    style: "Rock & Roll",
    moods: ["nostalgie", "energie"],
  },
  {
    style: "Rockabilly",
    moods: ["energie", "nostalgie"],
  },
  {
    style: "Soft Rock",
    moods: ["rust", "nostalgie"],
  },
  {
    style: "AOR",
    moods: ["nostalgie"],
  },
  {
    style: "Pop Rock",
    moods: ["nostalgie", "energie"],
  },
  {
    style: "Power Pop",
    moods: ["energie"],
  },
  {
    style: "Folk Rock",
    moods: ["warm", "nostalgie"],
  },
  {
    style: "Country Rock",
    moods: ["warm", "nostalgie"],
  },
  {
    style: "Lo-Fi",
    moods: ["rust"],
  },
  {
    style: "Folk",
    moods: ["rust", "warm"],
  },
  {
    style: "Country",
    moods: ["warm", "nostalgie"],
  },
  {
    style: "Bluegrass",
    moods: ["energie", "warm"],
  },
  {
    style: "Celtic",
    moods: ["warm"],
  },
  {
    style: "Chanson",
    moods: ["nostalgie", "warm"],
  },
  {
    style: "Ballad",
    moods: ["rust"],
  },
  {
    style: "Vocal",
    moods: ["nostalgie", "warm"],
  },
  {
    style: "Roots Reggae",
    moods: ["warm", "rust"],
  },
  {
    style: "Dub",
    moods: ["rust"],
  },
  {
    style: "Ska",
    moods: ["energie"],
  },
  {
    style: "Rocksteady",
    moods: ["warm", "nostalgie"],
  },
  {
    style: "Dancehall",
    moods: ["energie"],
  },
  {
    style: "Boom Bap",
    moods: ["nostalgie", "energie"],
  },
  {
    style: "Baroque",
    moods: ["rust"],
  },
  {
    style: "Romantic",
    moods: ["rust"],
  },
  {
    style: "Modern",
    moods: ["avontuur"],
  },
  {
    style: "Contemporary",
    moods: ["avontuur"],
  },
  {
    style: "Opera",
    moods: ["nostalgie"],
  },
  {
    style: "Soundtrack",
    moods: ["nostalgie"],
  },
  {
    style: "Musical",
    moods: ["nostalgie"],
  },
  {
    style: "Holiday",
    moods: ["nostalgie", "warm"],
  },
];

// Version 2 fills the remaining Discogs genres and styles, so nearly every
// record starts with a mood. Version 3 adds the wistful mood ("weemoed"),
// retunes a few broad styles and adds default weather moods. Upgrades never overwrite rules the user changed.
export const MOOD_DEFAULTS_VERSION = 3;
export const ADDED_GENRE_MOODS: SelectionPreferences["genreMoods"] = [
  {
    genre: "Brass & Military",
    moods: ["nostalgie"],
  },
  {
    genre: "Non-Music",
    moods: [],
  },
];
export { ADDED_STYLE_MOODS };
const V2_GENRE_MOODS = [...CONCEPT_GENRE_MOODS, ...ADDED_GENRE_MOODS];
const V2_STYLE_MOODS = [...CONCEPT_STYLE_MOODS, ...ADDED_STYLE_MOODS];

const ruleKey = (name: string) =>
  name.trim().replace(/\s+/g, " ").toLocaleLowerCase();
// Melancholic concept weights >= 0.5, plus styles that had no fitting mood.
export const WEEMOED_GENRES = ["Blues"];
export const WEEMOED_STYLES = [
  // Concept
  "Trip Hop",
  "Post Rock",
  "Shoegaze",
  "Dream Pop",
  "Doom Metal",
  "Post-Punk",
  "Goth Rock",
  "Lo-Fi",
  "Folk",
  "Celtic",
  "Chanson",
  "Romantic",
  "Neo-Classical",
  "Opera",
  // Blues styles override the Blues genre, so they need it too
  "Blues",
  "Country Blues",
  "Delta Blues",
  "Piano Blues",
  // Added
  "Sadcore",
  "Slowcore",
  "Emo",
  "Darkwave",
  "Coldwave",
  "Ethereal",
  "Dark Ambient",
  "Gothic Metal",
  "Post-Metal",
  "Depressive Black Metal",
  "Fado",
  "Morna",
  "Rebetiko",
  "Tango",
  "Enka",
  "Torch Song",
  "Bolero",
  "Neofolk",
  "Modern Classical",
  "Impressionist",
  "Chamber Pop",
];
const withWeemoed = <T extends { moods: Mood[] }>(
  rules: T[],
  names: string[],
  name: (rule: T) => string,
): T[] => {
  const wanted = new Set(names.map(ruleKey));
  return rules.map((rule) =>
    wanted.has(ruleKey(name(rule)))
      ? { ...rule, moods: [...rule.moods, "weemoed"] }
      : rule,
  );
};
export const DEFAULT_GENRE_MOODS = withWeemoed(
  V2_GENRE_MOODS,
  WEEMOED_GENRES,
  (rule) => rule.genre,
);
// Common rock and pop styles made nearly every record "energie".
export const RETUNED_STYLE_MOODS: Record<string, Mood[]> = {
  "Pop Rock": ["nostalgie"],
  "Classic Rock": ["nostalgie"],
  "Synth-pop": ["nostalgie"],
};
const retuned = new Map(
  Object.entries(RETUNED_STYLE_MOODS).map(([name, moods]) => [
    ruleKey(name),
    moods,
  ]),
);
export const DEFAULT_STYLE_MOODS = withWeemoed(
  V2_STYLE_MOODS,
  WEEMOED_STYLES,
  (rule) => rule.style,
).map((rule) =>
  retuned.has(ruleKey(rule.style))
    ? { ...rule, moods: [...retuned.get(ruleKey(rule.style))!] }
    : rule,
);
export const DEFAULT_WEATHER_MOODS: SelectionPreferences["weatherMoods"] = {
  rain: ["weemoed", "rust"],
  snow: ["rust", "warm"],
  cold: ["warm", "weemoed"],
  warm: ["energie", "avontuur"],
};

const withMissing = <T>(saved: T[], added: T[], name: (rule: T) => string) => {
  // A deliberately emptied list stays empty.
  if (!saved.length) return saved;
  const present = new Set(saved.map((rule) => ruleKey(name(rule))));
  return [
    ...saved,
    ...structuredClone(added).filter(
      (rule) => !present.has(ruleKey(name(rule))),
    ),
  ];
};
const sameMoods = (a: Mood[], b: Mood[]) =>
  a.length === b.length && a.every((mood) => b.includes(mood));
// Moves rules still equal to their old default to the new default.
const upgradeUntouched = <T extends { moods: Mood[] }>(
  saved: T[],
  previous: T[],
  next: T[],
  name: (rule: T) => string,
) => {
  const before = new Map(previous.map((rule) => [ruleKey(name(rule)), rule]));
  const after = new Map(next.map((rule) => [ruleKey(name(rule)), rule]));
  return saved.map((rule) => {
    const key = ruleKey(name(rule));
    const old = before.get(key);
    const updated = after.get(key);
    return old && updated && sameMoods(rule.moods, old.moods)
      ? { ...rule, moods: structuredClone(updated.moods) }
      : rule;
  });
};
// Adds rules introduced after `fromVersion` without touching changed rules.
// Concept rules a user removed earlier stay removed.
export function addMissingMoodDefaults(
  preferences: SelectionPreferences,
  fromVersion: number,
): SelectionPreferences {
  let result = preferences;
  if (fromVersion < 2)
    result = {
      ...result,
      genreMoods: withMissing(
        result.genreMoods,
        ADDED_GENRE_MOODS,
        (rule) => rule.genre,
      ),
      styleMoods: withMissing(
        result.styleMoods ?? [],
        ADDED_STYLE_MOODS,
        (rule) => rule.style,
      ),
    };
  if (fromVersion < 3) {
    const weather = result.weatherMoods;
    const unset =
      !weather.rain.length && !weather.cold.length && !weather.warm.length;
    result = {
      ...result,
      genreMoods: upgradeUntouched(
        result.genreMoods,
        V2_GENRE_MOODS,
        DEFAULT_GENRE_MOODS,
        (rule) => rule.genre,
      ),
      styleMoods: upgradeUntouched(
        result.styleMoods ?? [],
        V2_STYLE_MOODS,
        DEFAULT_STYLE_MOODS,
        (rule) => rule.style,
      ),
      // Fill weather only when nothing was chosen; snow is new for everyone.
      weatherMoods: unset
        ? structuredClone(DEFAULT_WEATHER_MOODS)
        : {
            ...weather,
            snow: weather.snow ?? structuredClone(DEFAULT_WEATHER_MOODS.snow),
          },
    };
  }
  return result;
}
