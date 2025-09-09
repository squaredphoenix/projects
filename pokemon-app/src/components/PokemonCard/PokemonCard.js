import { Card, Button, Image } from "react-bootstrap";
import groupGamesByLocation from "../../utils/groupByLocation";

const PokemonCard = ({ pokemon, toggleCaptured, setExpandedId, isExpanded }) => {
    const grouped = groupGamesByLocation(pokemon.games);

    return (
        <Card className="flex-shrink-0 d-flex flex-row shadow-sm" style={{ minWidth: "fit-content", borderRadius: "12px" }}>
            {/* Left Section */}
            <div className="bg-light text-center d-flex flex-column align-items-center p-2" style={{ width: 150, borderRadius: "12px", height: "100%" }}>
                <div className="d-flex flex-column align-items-center" style={{ width: "100%", height: "100%", cursor: "pointer" }} onClick={() => setExpandedId((prev) => (prev === pokemon.Dex_Number ? null : pokemon.Dex_Number))}>
                    <div style={{ borderBottom: "1px solid black", width: "100%" }}>
                        <Image src={`./images/${pokemon.Pokemon}.png`} alt={pokemon.Pokemon} fluid className="mb-2" style={{ width: "80%" }} />
                    </div>
                    <div className="m-3" style={{ height: "100%" }}>
                        <h6 className="my-3" style={{ writingMode: "vertical-rl", textOrientation: "upright" }}>
                            {pokemon.Pokemon}
                        </h6>
                    </div>
                    <div className="w-100 border-top py-1">
                        <strong>{pokemon.Dex_Number}</strong>
                    </div>
                </div>
                <Button variant={pokemon.captured ? "success" : "danger"} size="sm" className="mt-2" onClick={() => toggleCaptured(pokemon.Dex_Number)}>
                    {pokemon.captured ? "✅ Captured" : "❌ Not Captured"}
                </Button>
            </div>

            {/* Right Section */}
            {isExpanded && (
                <div className="flex-grow-1 p-3 border-start" style={{ width: 300, transition: "width 0.5s ease" }}>
                    {Object.entries(grouped).map(([location, games], index) => (
                        <div key={index} className="mb-3 pb-2 border-bottom">
                            <div className="fw-bold">{games.join(", ")}</div>
                            <div className="text-muted small">{location}</div>
                        </div>
                    ))}
                </div>
            )}
        </Card>
    );
};

export default PokemonCard;
