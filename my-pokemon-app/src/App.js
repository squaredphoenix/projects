import React, { useState, useMemo } from "react";
import { Container } from "react-bootstrap";
import "./App.css";
import pokemonData from "./data/test.json";
import PokemonCard from "./components/PokemonCard";
import Filters, { CAPTURED_FILTER } from "./components/Filters";

export default function App() {
    const [expandedDex, setExpandedDex] = useState(null);
    const [pokemonList, setPokemonList] = useState(pokemonData.map((p) => ({ ...p, captured: p.captured ?? false })));
    const [selectedGames, setSelectedGames] = useState([]);
    const [captureFilter, setCaptureFilter] = useState(CAPTURED_FILTER.ALL);

    const allGames = useMemo(() => {
        const gamesSet = new Set();
        pokemonList.forEach((pokemon) => {
            Object.entries(pokemon).forEach(([key, value]) => {
                if (key !== "Dex_Number" && key !== "Pokemon" && key !== "captured" && value) {
                    Object.entries(value).forEach(([key, value]) => {
                        gamesSet.add(key);
                    });
                }
            });
        });
        return Array.from(gamesSet).sort();
    }, [pokemonList]);

    const filteredList = useMemo(() => {
        return pokemonList.filter((pokemon) => {
            const gameMatch = selectedGames.length === 0 || selectedGames.some((game) => pokemon.games[game].location);

            const captureMatch = captureFilter === CAPTURED_FILTER.ALL || (captureFilter === CAPTURED_FILTER.CAPTURED && pokemon.captured) || (captureFilter === CAPTURED_FILTER.NOT_CAPTURED && !pokemon.captured);

            return gameMatch && captureMatch;
        });
    }, [selectedGames, pokemonList, captureFilter]);

    const capturedCount = useMemo(() => {
        return filteredList.filter((pokemon) => pokemon.captured).length;
    }, [filteredList]);

    const availableCount = filteredList.length;

    const handleCardClick = (dexNumber) => setExpandedDex((prev) => (prev === dexNumber ? null : dexNumber));

    const toggleCaptured = (dexNumber) => {
        const updatedList = pokemonList.map((pokemon) => (pokemon.Dex_Number === dexNumber ? { ...pokemon, captured: !pokemon.captured } : pokemon));
        setPokemonList(updatedList);
    };

    const handleDownload = () => {
        const blob = new Blob([JSON.stringify(filteredList, null, 2)], {
            type: "application/json",
        });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = "Pokemon_List.json";
        a.click();
        URL.revokeObjectURL(url);
    };

    const handleCheckboxChange = (game) => {
        setSelectedGames((prev) => (prev.includes(game) ? prev.filter((g) => g !== game) : [...prev, game]));
    };

    return (
        <div style={{ padding: "2%", height: "100vh", boxSizing: "border-box" }}>
            <Container fluid style={{ display: "flex", flexDirection: "column", height: "100%" }}>
                <div style={{ marginBottom: "1rem" }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "1rem" }}>
                        <Filters allGames={allGames} selectedGames={selectedGames} handleCheckboxChange={handleCheckboxChange} captureFilter={captureFilter} setCaptureFilter={setCaptureFilter} />

                        {/* 📊 Counters + Download */}
                        <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: "0.5rem", minWidth: "200px" }}>
                            <div style={{ fontWeight: "bold", textAlign: "right" }}>
                                <div>Captured Pokémon: {capturedCount}</div>
                                <div>Available Pokémon (Filtered): {availableCount}</div>
                            </div>
                            <button onClick={handleDownload} style={{ padding: "0.5rem 1rem", backgroundColor: "#4CAF50", color: "white", border: "none", borderRadius: "5px", cursor: "pointer", whiteSpace: "nowrap" }}>
                                Download JSON
                            </button>
                        </div>
                    </div>
                </div>

                <div style={{ flex: 1 }}>
                    <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "row", gap: "0.75rem", overflowX: "auto", overflowY: "hidden", whiteSpace: "nowrap", boxSizing: "border-box", paddingBottom: "10px" }}>
                        {filteredList.map((item) => (
                            <PokemonCard key={item.Dex_Number} item={item} isExpanded={expandedDex === item.Dex_Number} onClick={() => handleCardClick(item.Dex_Number)} toggleCaptured={() => toggleCaptured(item.Dex_Number)} />
                        ))}
                    </div>
                </div>
            </Container>
        </div>
    );
}
