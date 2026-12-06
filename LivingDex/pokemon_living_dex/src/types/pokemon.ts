export interface GameEntry {
  "In game": boolean;
  Locations?: string[];
}

export type GameCollection = {
  [gameName: string]: GameEntry;
};

export interface Pokemon {
  dex_number: string;
  name: string;
  captured: boolean;
  Forms: string[];
  Games: {
    [generation: string]: GameCollection;
  };
}
