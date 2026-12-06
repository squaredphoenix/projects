"use client";

import { useState } from "react";
import { Col, Container, Row } from "react-bootstrap";
import type { Pokemon } from "@/types/pokemon";
import PokemonGrid from "@/components/PokemonGrid/PokemonGrid";
import PokemonDetails from "@/components/PokemonDetails/PokemonDetails";
import StatsBar from "@/components/StatsBar/StatsBar";
import GameSelector from "@/components/GameSelector/GameSelector";
import styles from "./DexClient.module.css";

interface DexClientProps {
  initialData: Pokemon[];
}

export default function DexClient({ initialData }: DexClientProps) {
  const [allPokemon, setAllPokemon] = useState<Pokemon[]>(initialData);
  const [currentSelected, setCurrentSelected] = useState<Pokemon | null>(null);
  const [ownedGames, setOwnedGames] = useState<string[]>([]);
  const [showGameSelector, setShowGameSelector] = useState(false);

  async function handleToggleCapture(pokemon: Pokemon) {
    const newCaptured = !pokemon.captured;

    // Optimistically update UI
    setAllPokemon((prev) =>
      prev.map((p) =>
        p.dex_number === pokemon.dex_number ? { ...p, captured: newCaptured } : p
      )
    );
    // Keep the details panel in sync
    setCurrentSelected((prev) =>
      prev?.dex_number === pokemon.dex_number ? { ...prev, captured: newCaptured } : prev
    );

    // Persist to pokedex.json via API
    try {
      const res = await fetch("/api/capture", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ dex_number: pokemon.dex_number, captured: newCaptured }),
      });
      if (!res.ok) {
        console.error("Failed to persist capture state:", await res.text());
      }
    } catch (err) {
      console.error("Error calling /api/capture:", err);
    }
  }

  function handleSelectPokemon(pokemon: Pokemon) {
    setCurrentSelected(pokemon);
  }

  function handleToggleGame(game: string) {
    setOwnedGames((prev) =>
      prev.includes(game) ? prev.filter((g) => g !== game) : [...prev, game]
    );
  }

  function handleClearGames() {
    setOwnedGames([]);
  }

  return (
    <Container
      fluid
      className="h-100"
      style={{ padding: 0, minHeight: 0, display: "flex", flexDirection: "column", gap: "12px" }}
    >
      {/* Stats bar sits above everything */}
      <StatsBar
        allPokemon={allPokemon}
        ownedGames={ownedGames}
        onOpenGameSelector={() => setShowGameSelector(true)}
      />

      <Row
        className="h-100"
        style={{ margin: 0, gap: "16px", flexWrap: "nowrap", minHeight: 0, flex: 1 }}
      >
        <Col
          xs={12}
          md={currentSelected ? 8 : 12}
          style={{ padding: 0, display: "flex", flexDirection: "column", minHeight: 0 }}
        >
          <PokemonGrid
            pokemonData={allPokemon}
            onSelectPokemon={handleSelectPokemon}
            selectedPokemon={currentSelected}
          />
        </Col>

        {currentSelected && (
          <Col className={`${styles.detailsPanel} d-none d-md-flex`}>
            <PokemonDetails
              pokemon={currentSelected}
              allPokemon={allPokemon}
              onToggleCapture={handleToggleCapture}
              onSelectPokemon={handleSelectPokemon}
            />
          </Col>
        )}
      </Row>

      <GameSelector
        show={showGameSelector}
        ownedGames={ownedGames}
        onToggleGame={handleToggleGame}
        onClose={() => setShowGameSelector(false)}
        onClearAll={handleClearGames}
      />
    </Container>
  );
}
