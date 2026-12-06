/** All game titles grouped by their generation key, in display order. */
export const GAME_GROUPS: { label: string; games: string[] }[] = [
  {
    label: "Let's GO",
    games: ["Let's Go Pikachu", "Let's Go Eevee"],
  },
  {
    label: "Sword & Shield",
    games: [
      "Sword",
      "Shield",
      "Sword - Isle of Armor",
      "Shield - Isle of Armor",
      "Sword - Crown Tundra",
      "Shield - Crown Tundra",
    ],
  },
  {
    label: "Brilliant Diamond & Shining Pearl",
    games: ["Brilliant Diamond", "Shining Pearl"],
  },
  {
    label: "Scarlet & Violet",
    games: [
      "Scarlet",
      "Violet",
      "Scarlet - Teal Mask",
      "Violet - Teal Mask",
      "Scarlet - Indigo Disk",
      "Violet - Indigo Disk",
    ],
  },
  {
    label: "Legends: Arceus",
    games: ["Legends: Arceus"],
  },
  {
    label: "Legends: Z-A",
    games: ["Legends: Z-A", "Legends: Z-A - Mega Dimension"],
  },
];

export const ALL_GAME_TITLES = GAME_GROUPS.flatMap((g) => g.games);
