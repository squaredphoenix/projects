export const GEN_RANGES: Record<string, [number, number]> = {
  I: [1, 151],
  II: [152, 251],
  III: [252, 386],
  IV: [387, 493],
  V: [494, 649],
  VI: [650, 721],
  VII: [722, 809],
  VIII: [810, 905],
  IX: [906, 1025],
};

export const GENERATIONS = Object.keys(GEN_RANGES) as (keyof typeof GEN_RANGES)[];

/** Pokemon name fragments that indicate regional variants or forms to exclude from the living dex count */
export const PARTIALS_TO_REMOVE = [
  "Alolan",
  "Hisuian",
  "Galarian",
  "Paldean",
  "eternal",
  "White stripe",
];
