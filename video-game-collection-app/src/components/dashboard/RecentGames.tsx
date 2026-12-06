'use client';

import React, { useState } from 'react';
import { Row, Col } from 'react-bootstrap';
import { Game } from '@/lib/types';
import { Gamepad2, Edit, Trash2 } from 'lucide-react';
import { getStatusBadge } from '@/components/games/GameCard';
import GameDetailModal from '@/components/games/GameDetailModal';
import GameFormModal from '@/components/games/GameFormModal';
import DeleteConfirmModal from '@/components/games/DeleteConfirmModal';
import { useGames } from '@/lib/GameContext';

interface RecentGamesProps {
  games: Game[];
  title: string;
  emptyMessage?: string;
}

function MiniCard({ game, onView, onEdit, onDelete }: {
  game: Game;
  onView: (g: Game) => void;
  onEdit: (g: Game) => void;
  onDelete: (g: Game) => void;
}) {
  return (
    <div
      style={{
        display: 'flex',
        gap: '0.75rem',
        alignItems: 'center',
        padding: '0.75rem',
        background: 'var(--bg-secondary)',
        borderRadius: 'var(--radius-md)',
        border: '1px solid var(--border-color)',
        cursor: 'pointer',
        transition: 'all 0.2s ease',
      }}
      className="mini-card"
      onClick={() => onView(game)}
    >
      {/* Cover */}
      <div
        style={{
          width: 40,
          height: 54,
          borderRadius: 'var(--radius-sm)',
          overflow: 'hidden',
          flexShrink: 0,
          background: 'var(--bg-card)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        {game.coverImage ? (
          <img
            src={game.coverImage}
            alt={game.title}
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
        ) : (
          <Gamepad2 size={16} style={{ color: 'var(--text-secondary)', opacity: 0.4 }} />
        )}
      </div>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontWeight: 700, fontSize: '0.8rem', color: 'var(--text-primary)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
          {game.title}
        </div>
        <div style={{ fontSize: '0.7rem', color: 'var(--text-secondary)' }}>
          {game.platforms[0] || ''}
        </div>
        <div style={{ marginTop: 2 }}>{getStatusBadge(game)}</div>
      </div>
      <div style={{ display: 'flex', gap: 4, flexShrink: 0 }} onClick={e => e.stopPropagation()}>
        <button className="btn-icon" style={{ width: 24, height: 24 }} onClick={() => onEdit(game)}><Edit size={11} /></button>
        <button className="btn-icon" style={{ width: 24, height: 24, borderColor: 'rgba(231,76,60,0.3)', color: '#e74c3c' }} onClick={() => onDelete(game)}><Trash2 size={11} /></button>
      </div>
      <style>{`.mini-card:hover { border-color: var(--accent-primary) !important; }`}</style>
    </div>
  );
}

export default function RecentGames({ games, title, emptyMessage = 'No games here yet.' }: RecentGamesProps) {
  const { deleteGame, moveToCollection } = useGames();
  const [viewingGame, setViewingGame] = useState<Game | null>(null);
  const [editingGame, setEditingGame] = useState<Game | null>(null);
  const [deletingGame, setDeletingGame] = useState<Game | null>(null);

  if (games.length === 0) {
    return (
      <div>
        <div className="section-heading">{title}</div>
        <div style={{ padding: '1.5rem', textAlign: 'center', color: 'var(--text-secondary)', fontSize: '0.8rem', background: 'var(--bg-card)', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)' }}>
          {emptyMessage}
        </div>
      </div>
    );
  }

  return (
    <div>
      <div className="section-heading">{title}</div>
      <Row className="g-2">
        {games.map(game => (
          <Col key={game.id} xs={12} sm={6} lg={4}>
            <MiniCard
              game={game}
              onView={setViewingGame}
              onEdit={setEditingGame}
              onDelete={setDeletingGame}
            />
          </Col>
        ))}
      </Row>

      <GameDetailModal
        show={!!viewingGame}
        onHide={() => setViewingGame(null)}
        game={viewingGame}
        onEdit={g => { setViewingGame(null); setEditingGame(g); }}
        onDelete={g => { setViewingGame(null); setDeletingGame(g); }}
        onMoveToCollection={g => moveToCollection(g.id)}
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
    </div>
  );
}
