import React from "react";
import PokemonCard from "./PokemonCard/PokemonCard";

const PokemonList = ({ pokemon, toggleCaptured, setExpandedId, expandedId }) => (
    <div className="d-flex overflow-auto gap-3 py-2" style={{ flex: "1" }}>
        {pokemon.map((p, index) => (
            <PokemonCard key={index} pokemon={p} toggleCaptured={toggleCaptured} setExpandedId={setExpandedId} isExpanded={expandedId === p.Dex_Number} />
        ))}
    </div>
);

export default PokemonList;
