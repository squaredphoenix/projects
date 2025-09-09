export default function filterPokemon(data, filters) {
    const { selectedGames, selectCapture, selectExclude, selectTrackable } = filters;

    return data.filter((p) => {
        const matchesGame = selectedGames.length === 0 || selectedGames.some((game) => p.games[game]?.pokedex);

        const matchesCapture = selectCapture.length === 0 || (selectCapture === "Captured" && p.captured) || (selectCapture === "Not Captured" && !p.captured);

        const excludeEvolution = selectExclude.includes("Evolution") && (selectedGames.some((game) => p.games[game]?.location === "Evolution") || (selectedGames.length === 0 && Object.values(p.games).some((g) => g.location === "Evolution")));

        const matchesLocation = selectedGames.some((game) => p.games[game]?.location) || selectTrackable.length === 0;

        return matchesLocation && matchesGame && matchesCapture && !excludeEvolution;
    });
}
