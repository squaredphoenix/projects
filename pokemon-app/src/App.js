import { useState } from "react";
import { Row, Col, Container } from "react-bootstrap";
import "./App.css";
import Filters from "./components/Filters/Filters";
import PokemonList from "./components/PokemonList";
import usePokemonFilters from "./hooks/usePokemonFilters";
import filterPokemon from "./utils/filterPokemon";

const App = () => {
    const [expandedId, setExpandedId] = useState(null);

    const { pokemonData, allGames, selectedGames, selectCapture, selectExclude, selectTrackable, setSelectedCapture, toggleGame, toggleExclude, toggleTrackable, toggleCapturedStats } = usePokemonFilters();

    const filteredPokemon = filterPokemon(pokemonData, { selectedGames, selectCapture, selectExclude, selectTrackable });

    return (
        <Container fluid className="App">
            <Row className="p-4" style={{ height: "100vh" }}>
                <Filters allGames={allGames} selectedGames={selectedGames} selectCapture={selectCapture} selectExclude={selectExclude} selectTrackable={selectTrackable} toggleGame={toggleGame} setSelectedCapture={setSelectedCapture} toggleExclude={toggleExclude} toggleTrackable={toggleTrackable} />
                <Col xs={12} md={10} style={{ maxHeight: "100vh" }}>
                    <div className="d-flex flex-column" style={{ height: "100%" }}>
                        <h3>Pokémon</h3>
                        <PokemonList pokemon={filteredPokemon} toggleCaptured={toggleCapturedStats} setExpandedId={setExpandedId} expandedId={expandedId} />
                    </div>
                </Col>
            </Row>
        </Container>
    );
};

export default App;
