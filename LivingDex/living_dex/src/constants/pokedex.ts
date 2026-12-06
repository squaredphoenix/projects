export interface PokedexGroup {
  category: string;
  items: PokedexItem[];
}

export interface PokedexItem {
  name: string;
  type: "dex" | "form" | "game";
}

export const POKEDEX_GROUPS: PokedexGroup[] = [
  {
    category: "Generations",

    items: [
      {
        name: "National Dex",
        type: "dex",
      },
      {
        name: "Gen 1 - Kanto Dex",
        type: "dex",
      },
      {
        name: "Gen 2 - Johto Dex",
        type: "dex",
      },
      {
        name: "Gen 3 - Hoenn Dex",
        type: "dex",
      },
      {
        name: "Gen 4 - Sinnoh Dex",
        type: "dex",
      },
      {
        name: "Gen 5 - Unova Dex",
        type: "dex",
      },
      {
        name: "Gen 6 - Kalos Dex",
        type: "dex",
      },
      {
        name: "Gen 7 - Alola Dex",
        type: "dex",
      },
      {
        name: "Gen 8 - Galar Dex",
        type: "dex",
      },
      {
        name: "Gen 9 - Paldea Dex",
        type: "dex",
      },
    ],
  },

  {
    category: "Forms",

    items: [
      {
        name: "Regional Forms",
        type: "form",
      },
      {
        name: "Mega Evolutions",
        type: "form",
      },
      {
        name: "Gigantamax Forms",
        type: "form",
      },
      {
        name: "Alolan Forms",
        type: "form",
      },
      {
        name: "Galarian Forms",
        type: "form",
      },
      {
        name: "Hisuian Forms",
        type: "form",
      },
      {
        name: "Paldean Forms",
        type: "form",
      },
    ],
  },

  {
    category: "Games",

    items: [
      {
        name: "Let's GO Pikachu / Eevee",
        type: "game",
      },
      {
        name: "Sword / Shield",
        type: "game",
      },
      {
        name: "Brilliant Diamond / Shining Pearl",
        type: "game",
      },
      {
        name: "Legends: Arceus",
        type: "game",
      },
      {
        name: "Scarlet / Violet",
        type: "game",
      },
      {
        name: "Legends: Z-A",
        type: "game",
      },
    ],
  },
];
