export interface GameEntry {
  "In game": boolean;
  Locations?: string[];
}

/** Keys are individual game titles (e.g. "Scarlet", "Violet") */
export type GenerationGames = Record<string, GameEntry>;

/** Keys are generation labels (e.g. "SV", "SwSh") */
export type PokemonGames = Record<string, GenerationGames>;

export interface Pokemon {
  dex_number: string;
  name: string;
  captured: boolean;
  Forms?: string[];
  Games?: PokemonGames;
}

export interface PokemonWithDisplay extends Pokemon {
  displayNumber: number;
}
