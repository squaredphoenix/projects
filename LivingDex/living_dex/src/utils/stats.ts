import { Pokemon } from "@/types/pokemon";
import { PokemonStats } from "@/types/stats";
import { getGeneration } from "./gen";

export function calculatePokemonStats(pokemon: Pokemon[]): PokemonStats {
  return pokemon.reduce<PokemonStats>(
    (stats, mon) => {
      // Total Pokémon
      stats.totalEntries++;

      // Generation
      const generation = getGeneration(Number(mon.dex_number));

      // Total Pokémon in this generation
      stats.generationTotals[generation] =
        (stats.generationTotals[generation] ?? 0) + 1;

      // Captured Pokémon
      if (mon.captured) {
        stats.capturedCount++;

        stats.capturedByGeneration[generation] =
          (stats.capturedByGeneration[generation] ?? 0) + 1;
      }

      // Forms
      for (const form of mon.Forms) {
        stats.formCounts[form] = (stats.formCounts[form] ?? 0) + 1;
      }

      return stats;
    },
    {
      totalEntries: 0,
      capturedCount: 0,
      formCounts: {},
      generationTotals: {},
      capturedByGeneration: {},
    },
  );
}

export function getGenerationProgress(stats: PokemonStats) {
  return Object.keys(stats.generationTotals).map((generation) => ({
    generation,
    captured: stats.capturedByGeneration[generation] ?? 0,
    total: stats.generationTotals[generation],
    percent:
      (
        ((stats.capturedByGeneration[generation] ?? 0) /
          stats.generationTotals[generation]) *
        100
      ).toFixed(1) + "%",
  }));
}
