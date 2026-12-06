export interface PokemonStats {
    totalEntries: number;
    capturedCount: number;
    formCounts: Record<string, number>;
    generationTotals: Record<string, number>;
    capturedByGeneration: Record<string, number>;
}