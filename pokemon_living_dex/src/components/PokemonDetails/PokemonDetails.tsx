"use client";

import { useState, useEffect } from "react";
import { Button, Nav } from "react-bootstrap";
import { Pokemon, GameEntry, GenerationGames } from "@/types/pokemon";
import styles from "./PokemonDetails.module.css";

const REGIONAL_PREFIXES = ["Alolan", "Galarian", "Hisuian", "Paldean"];

/**
 * Game pairs that should be merged into a single entry when they share
 * identical locations (or are both unavailable / both available with no locations).
 * Order within each pair matches the key order in the JSON.
 */
const MERGE_PAIRS: [string, string][] = [
  ["Let's Go Pikachu", "Let's Go Eevee"],
  ["Sword", "Shield"],
  ["Sword - Isle of Armor", "Shield - Isle of Armor"],
  ["Sword - Crown Tundra", "Shield - Crown Tundra"],
  ["Brilliant Diamond", "Shining Pearl"],
  ["Scarlet", "Violet"],
  ["Scarlet - Teal Mask", "Violet - Teal Mask"],
  ["Scarlet - Indigo Disk", "Violet - Indigo Disk"],
];

function locsEqual(a: string[] | undefined, b: string[] | undefined): boolean {
  const la = a ?? [];
  const lb = b ?? [];
  if (la.length !== lb.length) return false;
  return la.every((v, i) => v === lb[i]);
}

interface MergedEntry {
  label: string;        // display name, e.g. "Scarlet / Violet"
  entry: GameEntry;     // the shared entry (or the first game's entry when not merged)
}

/** Merge paired games into single display entries when their data is identical. */
function mergeGameEntries(games: GenerationGames): MergedEntry[] {
  const consumed = new Set<string>();
  const result: MergedEntry[] = [];

  for (const [name, entry] of Object.entries(games)) {
    if (consumed.has(name)) continue;

    const pair = MERGE_PAIRS.find(([a, b]) => a === name || b === name);
    if (pair) {
      const [a, b] = pair;
      const partner = a === name ? b : a;
      const partnerEntry = games[partner];

      if (
        partnerEntry !== undefined &&
        partnerEntry["In game"] === entry["In game"] &&
        locsEqual(partnerEntry.Locations, entry.Locations)
      ) {
        consumed.add(name);
        consumed.add(partner);
        result.push({ label: `${a} / ${b}`, entry });
        continue;
      }
    }

    consumed.add(name);
    result.push({ label: name, entry });
  }

  return result;
}

/** Extract the base Pokémon name, stripping any regional prefix. */
function getBaseName(name: string): string {
  for (const prefix of REGIONAL_PREFIXES) {
    if (name.startsWith(prefix + " ")) {
      return name.slice(prefix.length + 1);
    }
  }
  return name;
}

interface Props {
  pokemon: Pokemon;
  allPokemon: Pokemon[];
  onToggleCapture: (pokemon: Pokemon) => void;
  onSelectPokemon: (pokemon: Pokemon) => void;
}

export default function PokemonDetails({ pokemon, allPokemon, onToggleCapture, onSelectPokemon }: Props) {
  const generations = Object.entries(pokemon.Games ?? {});
  const [activeGen, setActiveGen] = useState<string>(generations.length > 0 ? generations[0][0] : "");

  // Reset to the first gen tab whenever the selected Pokémon changes
  useEffect(() => {
    setActiveGen(generations.length > 0 ? generations[0][0] : "");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pokemon.dex_number]);

  // Find all entries that share the same base name but are not the current one
  const baseName = getBaseName(pokemon.name);
  const relatedForms = allPokemon.filter((p) => p.dex_number !== pokemon.dex_number && getBaseName(p.name) === baseName);

  // Battle forms are informational tags on the Pokémon itself (not separate dex entries)
  const BATTLE_FORMS = ["Mega", "Gigantamax"];
  const battleForms = (pokemon.Forms ?? []).filter((f) => BATTLE_FORMS.includes(f));

  return (
    <div className={styles.panel}>
      {/* ── Header: image, name, dex number ── */}
      <div className={styles.header}>
        <span className={styles.pokemonDexNumber}>#{String(pokemon.displayNumber).padStart(3, "0")}</span>
        <div className={styles.pokemonImageWrapper}>
          <img src={`/images/${encodeURIComponent(pokemon.name)}.png`} alt={pokemon.name} className={styles.pokemonImage} />
        </div>
        <span className={styles.pokemonName}>{pokemon.name}</span>

        <Button className={styles.pokemonCapturedBadge} variant={pokemon.captured ? "success" : "danger"} onClick={() => onToggleCapture(pokemon)}>
          {pokemon.captured ? "✓ Caught" : "✗ Missing"}
        </Button>
      </div>
      {/* ── Scrollable body ── */}
      <div className={styles.body}>
        {/* Related Forms */}
        {relatedForms.length > 0 && (
          <section className="mb-3">
            <p className={styles.sectionTitle}>Regional Forms</p>
            <div className={styles.relatedFormsList}>
              {relatedForms.map((form) => (
                <button key={form.dex_number} className={styles.relatedFormCard} onClick={() => onSelectPokemon(form)} title={`Go to ${form.name}`}>
                  <div className={styles.relatedFormImageWrapper}>
                    <img
                      src={`/images/${encodeURIComponent(form.name)}.png`}
                      alt={form.name}
                      className={styles.relatedFormImage}
                      style={{ filter: !form.captured ? "brightness(0)" : "none" }}
                      onError={(e) => {
                        e.currentTarget.src = "https://placehold.co/60x60";
                      }}
                    />
                    <span className={form.captured ? styles.relatedFormCaptured : styles.relatedFormUncaptured} />
                  </div>
                  <span className={styles.relatedFormName}>{form.name}</span>
                </button>
              ))}
            </div>
          </section>
        )}

        {/* Battle Forms */}
        {battleForms.length > 0 && (
          <section className="mb-3">
            <p className={styles.sectionTitle}>Battle Forms</p>
            <div className={styles.battleFormsList}>
              {battleForms.map((form) => (
                <span key={form} className={`${styles.battleFormBadge} ${form === "Mega" ? styles.battleFormMega : styles.battleFormGmax}`}>
                  {form === "Gigantamax" ? "Gigantamax" : "Mega Evolution"}
                </span>
              ))}
            </div>
          </section>
        )}

        {/* Game availability */}
        {generations.length > 0 && (
          <section>
            <p className={styles.sectionTitle}>Game Availability</p>

            {/* Generation tabs */}
            <Nav className={styles.genTabs}>
              {generations.map(([generation]) => (
                <Nav.Item key={generation}>
                  <Nav.Link className={`${styles.genTab} ${activeGen === generation ? styles.genTabActive : ""}`} onClick={() => setActiveGen(generation)}>
                    {generation}
                  </Nav.Link>
                </Nav.Item>
              ))}
            </Nav>

            {/* Active generation content */}
            {generations
              .filter(([generation]) => generation === activeGen)
              .map(([generation, games]) => (
                <div key={generation} className={styles.generationBlock}>
                  <div className={styles.gameRow}>
                    {mergeGameEntries(games).map(({ label, entry }) => (
                      <div key={label} className={styles.gameEntry}>
                        <span className={entry["In game"] ? styles.gameAvailable : styles.gameUnavailable}>
                          {entry["In game"] ? "✓" : "✗"}
                        </span>
                        <div>
                          <span className={styles.gameLabel}>{label}</span>
                          {entry["In game"] && entry.Locations && entry.Locations.length > 0 && (
                            <ul className={styles.locationList}>
                              {entry.Locations.map((loc) => (
                                <li key={loc} className={styles.locationItem}>
                                  {loc}
                                </li>
                              ))}
                            </ul>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
          </section>
        )}
      </div>
    </div>
  );
}
