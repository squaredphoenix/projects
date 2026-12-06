'use client';

import React, { useState } from 'react';
import { Row, Col } from 'react-bootstrap';
import { Game } from '@/lib/types';
import GameCard from './GameCard';
import GameListRow from './GameListRow';
import GameDetailModal from './GameDetailModal';
import GameFormModal from './GameFormModal';
import DeleteConfirmModal from './DeleteConfirmModal';
import { useGames } from '@/lib/GameContext';
import { Gamepad2 } from 'lucide-react';

interface GameGridProps {
  games: Game[];
  viewMode?: 'grid' | 'list';
  emptyMessage?: string;
  emptySubtext?: string;
  showMoveToCollection?: boolean;
}

export default function GameGrid({
  games,
  viewMode = 'grid',
  emptyMessage = 'No games found',
  emptySubtext = 'Try adjusting your search or filters.',
  showMoveToCollection = false,
}: GameGridProps) {
  const { deleteGame, moveToCollection } = useGames();
  const [viewingGame, setViewingGame] = useState<Game | null>(null);
  const [editingGame, setEditingGame] = useState<Game | null>(null);
  const [deletingGame, setDeletingGame] = useState<Game | null>(null);

  if (games.length === 0) {
    return (
      <div className="empty-state">
        <div className="empty-state-icon">
          <Gamepad2 size={28} />
        </div>
        <h3>{emptyMessage}</h3>
        <p>{emptySubtext}</p>
      </div>
    );
  }

  if (viewMode === 'list') {
    return (
      <>
        <div className="d-flex flex-column gap-2">
          {games.map(game => (
            <GameListRow
              key={game.id}
              game={game}
              onView={setViewingGame}
              onEdit={setEditingGame}
              onDelete={setDeletingGame}
            />
          ))}
        </div>

        <Modals
          viewingGame={viewingGame}
          editingGame={editingGame}
          deletingGame={deletingGame}
          setViewingGame={setViewingGame}
          setEditingGame={setEditingGame}
          setDeletingGame={setDeletingGame}
          deleteGame={deleteGame}
          moveToCollection={moveToCollection}
          showMoveToCollection={showMoveToCollection}
        />
      </>
    );
  }

  return (
    <>
      <Row className="g-3">
        {games.map(game => (
          <Col key={game.id} xs={6} sm={4} md={3} xl={2}>
            <GameCard
              game={game}
              onView={setViewingGame}
              onEdit={setEditingGame}
              onDelete={setDeletingGame}
            />
          </Col>
        ))}
      </Row>

      <Modals
        viewingGame={viewingGame}
        editingGame={editingGame}
        deletingGame={deletingGame}
        setViewingGame={setViewingGame}
        setEditingGame={setEditingGame}
        setDeletingGame={setDeletingGame}
        deleteGame={deleteGame}
        moveToCollection={moveToCollection}
        showMoveToCollection={showMoveToCollection}
      />
    </>
  );
}

interface ModalsProps {
  viewingGame: Game | null;
  editingGame: Game | null;
  deletingGame: Game | null;
  setViewingGame: (g: Game | null) => void;
  setEditingGame: (g: Game | null) => void;
  setDeletingGame: (g: Game | null) => void;
  deleteGame: (id: string) => void;
  moveToCollection: (id: string) => void;
  showMoveToCollection: boolean;
}

function Modals({
  viewingGame, editingGame, deletingGame,
  setViewingGame, setEditingGame, setDeletingGame,
  deleteGame, moveToCollection, showMoveToCollection,
}: ModalsProps) {
  return (
    <>
      <GameDetailModal
        show={!!viewingGame}
        onHide={() => setViewingGame(null)}
        game={viewingGame}
        onEdit={g => { setViewingGame(null); setEditingGame(g); }}
        onDelete={g => { setViewingGame(null); setDeletingGame(g); }}
        onMoveToCollection={showMoveToCollection ? g => moveToCollection(g.id) : undefined}
      />
      {editingGame && (
        <GameFormModal
          show={!!editingGame}
          onHide={() => setEditingGame(null)}
          mode="edit"
          game={editingGame}
        />
      )}
      <DeleteConfirmModal
        show={!!deletingGame}
        onHide={() => setDeletingGame(null)}
        game={deletingGame}
        onConfirm={g => deleteGame(g.id)}
      />
    </>
  );
}
