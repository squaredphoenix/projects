export interface FilterOption {
  label: string;
}

export interface FilterSubGroup {
  title: string;
  options?: FilterOption[];
  children?: FilterSubGroup[];
}

export interface FilterGroup {
  title: string;
  subGroups: FilterSubGroup[];
}

export const filterGroups: FilterGroup[] = [
  {
    title: "Generation",
    subGroups: [
      {
        title: "Main Series",
        options: [{ label: "Generation I" }, { label: "Generation II" }, { label: "Generation III" }, { label: "Generation IV" }, { label: "Generation V" }, { label: "Generation VI" }, { label: "Generation VII" }, { label: "Generation VIII" }, { label: "Generation IX" }],
      },
    ],
  },
  {
    title: "Forms",
    subGroups: [
      {
        title: "Battle Forms",
        options: [{ label: "Mega Evolution" }, { label: "Gigantamax" }],
      },
      {
        title: "Regional Forms",
        options: [{ label: "Alolan" }, { label: "Galarian" }, { label: "Hisuian" }, { label: "Paldean" }],
      },
    ],
  },
  {
    title: "Special Categories",
    subGroups: [
      {
        title: "Rare Pokémon",
        options: [{ label: "Legendary" }, { label: "Mythical" }, { label: "Ultra Beast" }, { label: "Paradox" }],
      },
    ],
  },
];
