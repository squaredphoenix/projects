import React from "react";

const CAPTURED_FILTER = {
    ALL: "All",
    CAPTURED: "Captured",
    NOT_CAPTURED: "Not Captured",
};

export default function Filters({ allGames, selectedGames, handleCheckboxChange, captureFilter, setCaptureFilter }) {
    return (
        <div style={{ flex: 1, minWidth: "300px" }}>
            <strong>Filter by Games:</strong>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "10px", marginTop: "0.5rem", maxWidth: "100%" }}>
                {allGames.map((game) => (
                    <label key={game} style={{ userSelect: "none" }}>
                        <input type="checkbox" checked={selectedGames.includes(game)} onChange={() => handleCheckboxChange(game)} /> {game}
                    </label>
                ))}
            </div>
            <div style={{ marginTop: "0.5rem", display: "flex", gap: "0.75rem", alignItems: "center" }}>
                <label>
                    <input type="radio" value="All" checked={captureFilter === "All"} onChange={() => setCaptureFilter("All")} /> All
                </label>
                <label>
                    <input type="radio" value="Captured" checked={captureFilter === "Captured"} onChange={() => setCaptureFilter("Captured")} /> Captured
                </label>
                <label>
                    <input type="radio" value="Not Captured" checked={captureFilter === "Not Captured"} onChange={() => setCaptureFilter("Not Captured")} /> Not Captured
                </label>
            </div>
        </div>
    );
}

export { CAPTURED_FILTER };
