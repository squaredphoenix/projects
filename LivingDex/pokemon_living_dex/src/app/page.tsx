"use client";

import { useState } from "react";
import { Row, Col, Card, CardHeader, CardBody, CardFooter, Navbar, Form, Button } from "react-bootstrap";
import { filterPokemonBySingleOption } from "@/utility/filter";
import { useFilter } from "@/context/PokemonContext";
import PokemonDetails from "@/components/PokemonDetails/PokemonDetails";
import { Pokemon } from "@/types/pokemon";

import styles from "./page.module.css";
import pokemonData from "@/data/pokedex.json";

export default function Home() {
  const { selectedFilter, selectedPokemon, setSelectedPokemon } = useFilter();
  const [capturedState, setCapturedState] = useState<Record<string, boolean>>({});

  const title = "national dex";
  const option = selectedFilter;

  const rawData = filterPokemonBySingleOption(pokemonData, option || "");
  // Merge local capture overrides on top of JSON data
  const data: Pokemon[] = rawData.map((p) =>
    p.dex_number in capturedState
      ? { ...p, captured: capturedState[p.dex_number] }
      : p
  );

  // Full list with capture state merged — used for related forms lookup
  const allPokemonWithState: Pokemon[] = (pokemonData as Pokemon[]).map((p) =>
    p.dex_number in capturedState
      ? { ...p, captured: capturedState[p.dex_number] }
      : p
  );

  const currentSelected: Pokemon | null = selectedPokemon
    ? {
        ...selectedPokemon,
        captured:
          selectedPokemon.dex_number in capturedState
            ? capturedState[selectedPokemon.dex_number]
            : selectedPokemon.captured,
      }
    : null;

  function handleToggleCapture(pokemon: Pokemon) {
    const current =
      pokemon.dex_number in capturedState
        ? capturedState[pokemon.dex_number]
        : pokemon.captured;
    setCapturedState((prev) => ({
      ...prev,
      [pokemon.dex_number]: !current,
    }));
  }

  function handleSelectPokemon(pokemon: Pokemon) {
    // Navigate to the related form, using the version with merged capture state
    const withState = allPokemonWithState.find(
      (p) => p.dex_number === pokemon.dex_number
    );
    setSelectedPokemon(withState ?? pokemon);
  }

  return (
    <div className={styles.page}>
      <main className={styles.main}>
        <div className="d-flex w-100 h-100 overflow-hidden">
          {/* Pokémon Grid Container */}
          <div className="flex-grow-1 h-100 overflow-auto pokemon-scroll" style={{ padding: "2rem" }}>
            <Row>
              <Col sm={3}>
                <h1>{title.toUpperCase()}</h1>
              </Col>
              <Col>
                <Navbar expand="lg">
                  <Navbar.Toggle aria-controls="navbarScroll" />
                  <Navbar.Collapse id="navbarScroll">
                    <Form className="d-flex w-100">
                      <Form.Control type="search" placeholder="Pokemon Name" className="me-2" aria-label="Search" />
                      <Button variant="outline-success">Search</Button>
                    </Form>
                  </Navbar.Collapse>
                </Navbar>
              </Col>
            </Row>
            <Row className="g-3 m-0 justify-content-start">
              {data.map((i) => (
                <Col key={i.dex_number} style={{ minWidth: "10rem", maxWidth: "11rem" }}>
                  <Card
                    className={`${styles.pokemonCard} text-white h-100`}
                    bg="transparent"
                    onClick={() => setSelectedPokemon(i)}
                    style={{ cursor: "pointer" }}
                  >
                    <CardHeader className="text-end border-0 pb-0 bg-transparent">
                      <small className="text-success fw-semibold">#{String(i.dex_number).padStart(4, "0")}</small>
                    </CardHeader>
                    <CardBody className="d-flex justify-content-center align-items-center py-2">
                      <img
                        src={`/images/${encodeURIComponent(i.name)}.png`}
                        alt={i.name}
                        className="w-75 object-fit-contain"
                        style={{
                          filter: !i.captured ? "brightness(0)" : "none",
                          transition: "transform 0.3s ease",
                        }}
                        onError={(e) => {
                          e.currentTarget.src = "https://placehold.co/120x80";
                        }}
                      />
                    </CardBody>
                    <CardFooter className="border-0 text-center pt-0 bg-transparent">
                      <strong className="text-truncate d-block" style={{ fontSize: "0.95rem" }}>
                        {i.name}
                      </strong>
                    </CardFooter>
                  </Card>
                </Col>
              ))}
            </Row>
          </div>

          {/* Pokémon Info Panel */}
          <div
            className="h-100 p-3"
            style={{
              width: "360px",
              flexShrink: 0,
              borderLeft: "1px solid rgba(255, 255, 255, 0.08)",
              background: "rgba(10, 28, 21, 0.4)",
            }}
          >
            <div
              className="h-100 rounded-3 p-3"
              style={{
                background: "rgba(25, 55, 42, 0.5)",
                border: "1px solid rgba(255, 255, 255, 0.06)",
                overflow: "hidden",
              }}
            >
              {currentSelected ? (
                <PokemonDetails
                  pokemon={currentSelected}
                  allPokemon={allPokemonWithState}
                  onToggleCapture={handleToggleCapture}
                  onSelectPokemon={handleSelectPokemon}
                />
              ) : (
                <div
                  className="h-100 d-flex flex-column align-items-center justify-content-center text-center"
                  style={{ opacity: 0.45 }}
                >
                  <span style={{ fontSize: "3rem" }}>🔍</span>
                  <h5 className="fw-bold mt-3 text-light">No Pokémon Selected</h5>
                  <p className="text-secondary mb-0" style={{ fontSize: "0.85rem" }}>
                    Click any card in the grid to view its details and game availability.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
