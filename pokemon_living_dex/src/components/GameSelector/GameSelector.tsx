"use client";

import { Modal, Button } from "react-bootstrap";
import { GAME_GROUPS } from "@/constants/games";
import styles from "./GameSelector.module.css";

interface GameSelectorProps {
  show: boolean;
  ownedGames: string[];
  onToggleGame: (game: string) => void;
  onClose: () => void;
  onClearAll: () => void;
}

export default function GameSelector({
  show,
  ownedGames,
  onToggleGame,
  onClose,
  onClearAll,
}: GameSelectorProps) {
  function isGroupFullySelected(games: string[]) {
    return games.every((g) => ownedGames.includes(g));
  }

  function toggleGroup(games: string[]) {
    if (isGroupFullySelected(games)) {
      // deselect all in group
      games.forEach((g) => {
        if (ownedGames.includes(g)) onToggleGame(g);
      });
    } else {
      // select all in group
      games.forEach((g) => {
        if (!ownedGames.includes(g)) onToggleGame(g);
      });
    }
  }

  return (
    <Modal show={show} onHide={onClose} centered contentClassName={styles.modalContent}>
      <Modal.Header closeButton className={styles.modalHeader}>
        <Modal.Title className={styles.modalTitle}>Your Games</Modal.Title>
      </Modal.Header>

      <Modal.Body className={styles.modalBody}>
        <p className={styles.modalSubtitle}>
          Select the games you own. Only Pokémon obtainable in these games will count toward your
          &ldquo;My Games&rdquo; stat.
        </p>

        <div className={styles.groupList}>
          {GAME_GROUPS.map(({ label, games }) => (
            <div key={label} className={styles.group}>
              {/* Group header — click to toggle the whole group */}
              <button
                className={`${styles.groupHeader} ${isGroupFullySelected(games) ? styles.groupHeaderActive : ""}`}
                onClick={() => toggleGroup(games)}
                aria-label={`Toggle all ${label} games`}
              >
                <span className={styles.groupLabel}>{label}</span>
                <span className={styles.groupCheckmark}>
                  {isGroupFullySelected(games) ? "✓" : ""}
                </span>
              </button>

              {/* Individual games */}
              <div className={styles.gameList}>
                {games.map((game) => {
                  const owned = ownedGames.includes(game);
                  return (
                    <button
                      key={game}
                      className={`${styles.gameChip} ${owned ? styles.gameChipOwned : ""}`}
                      onClick={() => onToggleGame(game)}
                      aria-pressed={owned}
                      aria-label={`${owned ? "Remove" : "Add"} ${game}`}
                    >
                      {owned && <span className={styles.chipCheck}>✓</span>}
                      <span>{game}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </Modal.Body>

      <Modal.Footer className={styles.modalFooter}>
        <Button variant="link" className={styles.clearBtn} onClick={onClearAll}>
          Clear all
        </Button>
        <Button className={styles.doneBtn} onClick={onClose}>
          Done
        </Button>
      </Modal.Footer>
    </Modal>
  );
}
