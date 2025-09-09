import { useState, useEffect } from "react";
import pokemonList from "../data/test.json";

export default function usePokemonFilters() {
    const [pokemonData, setPokemonData] = useState([]);
    const [selectedGames, setSelectedGames] = useState([]);
    const [selectCapture, setSelectedCapture] = useState([]);
    const [selectExclude, setSelectedExclude] = useState([]);
    const [selectTrackable, setSelectedTrackable] = useState([]);
    const [allGames, setAllGames] = useState([]);

    useEffect(() => {
        setPokemonData(pokemonList);
        const games = Object.keys(pokemonList[0]?.games || {});
        setAllGames(games);
    }, []);

    const toggleGame = (game) => setSelectedGames((prev) => (prev.includes(game) ? prev.filter((g) => g !== game) : [...prev, game]));

    const toggleExclude = (e) => setSelectedExclude((prev) => (prev.includes(e) ? prev.filter((ex) => ex !== e) : [...prev, e]));

    const toggleTrackable = (t) => setSelectedTrackable((prev) => (prev.includes(t) ? prev.filter((tr) => tr !== t) : [...prev, t]));

    const toggleCapturedStats = (dexNumber) => setPokemonData((prev) => prev.map((pokemon) => (pokemon.Dex_Number === dexNumber ? { ...pokemon, captured: !pokemon.captured } : pokemon)));

    return { pokemonData, allGames, selectedGames, selectCapture, selectExclude, selectTrackable, setSelectedCapture, toggleGame, toggleExclude, toggleTrackable, toggleCapturedStats };
}
