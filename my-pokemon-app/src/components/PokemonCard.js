import React from "react";

export default function PokemonCard({ item, isExpanded, onClick, toggleCaptured }) {
    const groupedLocations = (() => {
        const grouped = {};
        Object.entries(item).forEach(([key, value]) => {
            if (!value || ["Dex_Number", "Pokemon", "captured"].includes(key)) return;

            Object.entries(value).forEach(([key, value]) => {
                const name = key;
                Object.entries(value).forEach(([key, value]) => {
                    if (!value || ["in_pokedex"].includes(key)) return;
                    if (!grouped[value]) grouped[value] = [];
                    grouped[value].push(name);
                });
            });
        });
        return grouped;
    })();

    return (
        <div onClick={() => onClick(item.Dex_Number)} style={{ borderRadius: "12px", display: "inline-flex", flexDirection: "row", height: "100%", boxSizing: "border-box", backgroundColor: "#f5f0e1", border: "1px solid #d6c8a2", boxShadow: "2px 2px 10px rgba(0,0,0,0.2)", fontFamily: "Georgia, serif", color: "#5b4a2f", position: "relative", cursor: "pointer", transition: "all 0.3s ease" }}>
            <div style={{ borderRadius: "12px", width: "150px", minWidth: "150px", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", alignItems: "center", boxSizing: "border-box", backgroundColor: "#f5f0e1" }}>
                <div style={{ borderBottom: "1px solid", padding: "1rem" }}>
                    <img src={`https://img.pokemondb.net/sprites/home/normal/${item.Pokemon.toLowerCase()}.png`} alt={item.Pokemon} style={{ width: "100%", paddingBottom: "10px" }} />
                </div>
                <div style={{ flex: 1, display: "flex", justifyContent: "center", padding: "1rem" }}>
                    <h4 style={{ writingMode: "vertical-rl", textOrientation: "upright", margin: 0 }}>{item.Pokemon}</h4>
                </div>
                <div style={{ borderTop: "1px solid", width: "100%", textAlign: "center" }}>
                    <h4 style={{ margin: 0, padding: "1rem" }}>{item.Dex_Number}</h4>
                </div>
                <button
                    onClick={(e) => {
                        e.stopPropagation();
                        toggleCaptured(item.Dex_Number);
                    }}
                    style={{ marginBottom: "0.75rem", padding: "0.25rem 0.5rem", backgroundColor: item.captured ? "#28a745" : "#dc3545", color: "white", border: "none", borderRadius: "4px", cursor: "pointer" }}
                >
                    {item.captured ? "✅ Captured" : "❌ Not Captured"}
                </button>
            </div>
            <div style={{ width: isExpanded ? "450px" : "0px", overflow: "hidden", transition: "width .5s ease", borderLeft: isExpanded ? "1px solid #d6c8a2" : "none", padding: isExpanded ? "1rem" : "0", display: "flex", flexDirection: "column", justifyContent: "center", gap: "0.5rem", boxSizing: "border-box", whiteSpace: "normal", wordBreak: "break-word", textOverflow: "ellipsis" }}>
                {isExpanded &&
                    Object.entries(groupedLocations).map(([location, games], index) => (
                        <div key={index} style={{ marginBottom: "1rem", paddingBottom: "0.5rem", borderBottom: "1px solid #ccc" }}>
                            <div style={{ fontWeight: "bold", color: "#3e3e3e", marginBottom: "0.25rem" }}>{games.join(", ")}</div>
                            <div style={{ fontSize: "0.95rem", color: "#5a5a5a" }}>{location}</div>
                        </div>
                    ))}
            </div>
        </div>
    );
}
