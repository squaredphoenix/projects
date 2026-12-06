import { filterGroups, FilterGroup } from "@/types/filterConfig";

export function filterPokemonBySingleOption(pokemonList: any[], filterLabel: string): any[] {
  const getGenByDex = (dexStr: string): number => {
    const dex = parseInt(dexStr, 10);
    if (isNaN(dex)) return 0;
    if (dex <= 151) return 1;
    if (dex <= 251) return 2;
    if (dex <= 386) return 3;
    if (dex <= 493) return 4;
    if (dex <= 649) return 5;
    if (dex <= 721) return 6;
    if (dex <= 809) return 7;
    if (dex <= 907) return 8;
    return 9;
  };

  const getGenerationNumber = (genLabel: string): number => {
    const match = genLabel.match(/Generation\s+([IVXLCDM]+)/i);
    if (!match) return 0;
    const romanNumerals: Record<string, number> = {
      I: 1,
      II: 2,
      III: 3,
      IV: 4,
      V: 5,
      VI: 6,
      VII: 7,
      VIII: 8,
      IX: 9,
    };
    return romanNumerals[match[1]] || 0;
  };

  let targetSubGroupTitle = "";
  for (const group of filterGroups) {
    for (const subGroup of group.subGroups) {
      if (subGroup.options?.some((opt) => opt.label === filterLabel)) {
        targetSubGroupTitle = subGroup.title;
        break;
      }
    }
  }

  const regional = ["Alolan", "Galarian", "Hisuian", "Paldean"];

  return pokemonList.filter((pokemon) => {
    const pokemonName = pokemon.name || "";
    const isRegional = regional.some((region) => pokemonName.includes(region));

    if (targetSubGroupTitle === "Regional Forms") {
      const categories: string[] = pokemon.name || [];
      return categories.includes(filterLabel);
    }

    if (isRegional) return false;

    switch (targetSubGroupTitle) {
      case "Main Series": {
        const expectedGen = getGenerationNumber(filterLabel);
        return getGenByDex(pokemon.dex_number) === expectedGen;
      }

      case "Battle Forms": {
        const forms: string[] = (pokemon.Forms as string[]) || [];
        const normalizedFilter = filterLabel.replace(" Evolution", "");
        return forms.includes(normalizedFilter);
      }

      case "Rare Pokémon": {
        const forms: string[] = (pokemon.Forms as string[]) || [];
        const normalizedFilter = filterLabel.replace(" Beast", "");
        return forms.includes(normalizedFilter);
      }

      default: {
        return pokemonName.toLowerCase().includes(filterLabel.toLowerCase());
      }
    }
  });
}
