"use client";

import { useState } from "react";
import { Nav, Row } from "react-bootstrap";
import { GEN_RANGES, GENERATIONS, PARTIALS_TO_REMOVE } from "@/constants/generations";
import type { Pokemon } from "@/types/pokemon";
import PokemonCard from "@/components/PokemonCard/PokemonCard";
import styles from "./PokemonGrid.module.css";

interface PokemonGridProps {
  pokemonData: Pokemon[];
  selectedPokemon?: Pokemon | null;
  onSelectPokemon?: (pokemon: Pokemon) => void;
}

export default function PokemonGrid({ pokemonData, selectedPokemon, onSelectPokemon }: PokemonGridProps) {
  const [activeGen, setActiveGen] = useState<string>("I");

  const [min, max] = GEN_RANGES[activeGen];

  const cleanDex = pokemonData.filter(
    (pokemon) =>
      !PARTIALS_TO_REMOVE.some((term) =>
        pokemon.name.toLowerCase().includes(term.toLowerCase())
      )
  );

  const filteredPokemon = cleanDex
    .map((pokemon, i) => ({ ...pokemon, displayNumber: i + 1 }))
    .filter(({ displayNumber }) => displayNumber >= min && displayNumber <= max);

  return (
    <div className={styles.gridPanel}>
      <Nav
        variant="tabs"
        activeKey={activeGen}
        onSelect={(selectedKey) => selectedKey && setActiveGen(selectedKey)}
        className={styles.navTabs}
      >
        {GENERATIONS.map((gen) => (
          <Nav.Item key={gen}>
            <Nav.Link eventKey={gen}>Gen {gen}</Nav.Link>
          </Nav.Item>
        ))}
      </Nav>

      <div className={styles.pokemonGrid}>
        <Row xs={2} sm={3} md={4} lg={6} className="g-2 g-sm-3">
          {filteredPokemon.map((pokemon) => (
            <PokemonCard
              key={pokemon.displayNumber}
              pokemon={pokemon}
              isSelected={selectedPokemon?.dex_number === pokemon.dex_number}
              onSelect={onSelectPokemon}
            />
          ))}
        </Row>
      </div>
    </div>
  );
}
