"use client";

import { useMemo } from "react";
import type { Pokemon } from "@/types/pokemon";
import styles from "./StatsBar.module.css";

interface StatsBarProps {
  allPokemon: Pokemon[];
  ownedGames: string[];
  onOpenGameSelector: () => void;
}

/**
 * Returns true if every location requires trading from a *different* game
 * (e.g. "Trade from Pokémon Brilliant Diamond").
 * In-game NPC trades (e.g. "Cerulean City Trade") are NOT excluded.
 */
function isTradeOnly(locations: string[]): boolean {
  return locations.length > 0 && locations.every((loc) => /^trade from /i.test(loc));
}

/**
 * Returns true if the Pokémon can be caught (not just traded for) in at least
 * one of the owned games.
 */
function isCatchableInGames(pokemon: Pokemon, games: string[]): boolean {
  if (games.length === 0) return false;
  for (const genGames of Object.values(pokemon.Games ?? {})) {
    for (const [title, entry] of Object.entries(genGames)) {
      if (!games.includes(title)) continue;
      if (!entry["In game"]) continue;
      if (isTradeOnly(entry.Locations ?? [])) continue;
      return true;
    }
  }
  return false;
}

interface StatCardProps {
  label: string;
  caught: number;
  total: number;
  pct: number;
  accentClass: string;
  empty?: boolean;
}

function StatCard({ label, caught, total, pct, accentClass, empty = false }: StatCardProps) {
  return (
    <div className={styles.statCard}>
      <span className={styles.cardLabel}>{label}</span>

      <div className={styles.cardNumbers}>
        {empty ? (
          <span className={styles.cardEmpty}>—</span>
        ) : (
          <>
            <span className={styles.cardCaught}>{caught.toLocaleString()}</span>
            <span className={styles.cardSep}>/</span>
            <span className={styles.cardTotal}>{total.toLocaleString()}</span>
          </>
        )}
        {!empty && (
          <span className={styles.cardPct}>{pct.toFixed(1)}%</span>
        )}
      </div>

      <div className={styles.track} role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100} aria-label={label}>
        <div className={`${styles.fill} ${accentClass}`} style={{ width: empty ? "0%" : `${pct}%` }} />
      </div>
    </div>
  );
}

export default function StatsBar({ allPokemon, ownedGames, onOpenGameSelector }: StatsBarProps) {
  const stats = useMemo(() => {
    const total = allPokemon.length;
    const caught = allPokemon.filter((p) => p.captured).length;
    const catchable = allPokemon.filter((p) => isCatchableInGames(p, ownedGames));
    const catchableTotal = catchable.length;
    const catchableCaught = catchable.filter((p) => p.captured).length;
    return { total, caught, catchableTotal, catchableCaught };
  }, [allPokemon, ownedGames]);

  const overallPct = stats.total > 0 ? (stats.caught / stats.total) * 100 : 0;
  const myGamesPct = stats.catchableTotal > 0 ? (stats.catchableCaught / stats.catchableTotal) * 100 : 0;
  const hasGames = ownedGames.length > 0;

  return (
    <div className={styles.statsBar}>
      {/* Left — title */}
      <div className={styles.titleBlock}>
        <span className={styles.appIcon}>✦</span>
        <div>
          <p className={styles.appTitle}>Living Pokédex</p>
          <p className={styles.appSub}>Completion Tracker</p>
        </div>
      </div>

      <div className={styles.sep} />

      {/* Stat cards */}
      <div className={styles.cards}>
        <StatCard
          label="Overall"
          caught={stats.caught}
          total={stats.total}
          pct={overallPct}
          accentClass={styles.fillGreen}
        />

        <div className={styles.cardDivider} />

        <StatCard
          label="My Games"
          caught={stats.catchableCaught}
          total={stats.catchableTotal}
          pct={myGamesPct}
          accentClass={styles.fillBlue}
          empty={!hasGames}
        />
      </div>

      <div className={styles.sep} />

      {/* Game selector */}
      <button
        className={styles.gameBtn}
        onClick={onOpenGameSelector}
        aria-label="Select owned games"
      >
        <svg className={styles.gameBtnIcon} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <rect x="2" y="6" width="20" height="13" rx="3" stroke="currentColor" strokeWidth="1.5" />
          <path d="M7 12.5h4M9 10.5v4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          <circle cx="15.5" cy="11.5" r="1" fill="currentColor" />
          <circle cx="17.5" cy="13.5" r="1" fill="currentColor" />
        </svg>
        <span className={styles.gameBtnText}>
          {hasGames ? (
            <>
              <span className={styles.gameBtnCount}>{ownedGames.length}</span>
              <span className={styles.gameBtnLabel}>{ownedGames.length === 1 ? "game" : "games"}</span>
            </>
          ) : (
            <span className={styles.gameBtnLabel}>My Games</span>
          )}
        </span>
        <svg className={styles.gameBtnChevron} viewBox="0 0 16 16" fill="none" aria-hidden="true">
          <path d="M6 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
    </div>
  );
}
