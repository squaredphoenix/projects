import { Col } from "react-bootstrap";
import type { Pokemon, PokemonWithDisplay } from "@/types/pokemon";
import styles from "./PokemonCard.module.css";

interface PokemonCardProps {
  pokemon: PokemonWithDisplay;
  isSelected?: boolean;
  onSelect?: (pokemon: Pokemon) => void;
}

export default function PokemonCard({ pokemon, isSelected, onSelect }: PokemonCardProps) {
  const captureClass = pokemon.captured ? styles.pokemonCaptured : styles.pokemonUncaptured;
  const selectedClass = isSelected ? styles.pokemonSelected : "";

  return (
    <Col>
      <div
        className={`${styles.pokemonCard} ${captureClass} ${selectedClass}`}
        onClick={() => onSelect?.(pokemon)}
        role={onSelect ? "button" : undefined}
        tabIndex={onSelect ? 0 : undefined}
        onKeyDown={(e) => e.key === "Enter" && onSelect?.(pokemon)}
      >
        <span className={styles.pokemonDexNumber}>
          #{String(pokemon.displayNumber).padStart(3, "0")}
        </span>
        <div className={styles.pokemonImageWrapper}>
          <img
            src={`/images/${encodeURIComponent(pokemon.name)}.png`}
            alt={pokemon.name}
            className={styles.pokemonImage}
          />
        </div>
        <span className={styles.pokemonName}>{pokemon.name}</span>
        <span className={styles.pokemonCapturedBadge}>
          {pokemon.captured ? "✓ Caught" : "✗ Missing"}
        </span>
      </div>
    </Col>
  );
}
