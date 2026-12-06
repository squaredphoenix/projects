'use client';

import React from 'react';
import { Game } from '@/lib/types';
import { Gamepad2, Edit, Trash2, Info } from 'lucide-react';
import { getStatusBadge } from './GameCard';

interface GameListRowProps {
  game: Game;
  onView: (game: Game) => void;
  onEdit: (game: Game) => void;
  onDelete: (game: Game) => void;
}

export default function GameListRow({ game, onView, onEdit, onDelete }: GameListRowProps) {
  return (
    <div className="game-list-row" onClick={() => onView(game)}>
      {/* Cover thumbnail */}
      <div className="game-list-cover">
        {game.coverImage ? (
          <img src={game.coverImage} alt={game.title} />
        ) : (
          <Gamepad2 size={20} style={{ color: 'var(--text-secondary)', opacity: 0.4 }} />
        )}
      </div>

      {/* Info */}
      <div className="game-list-info">
        <div className="game-list-title">{game.title}</div>
        <div className="game-list-meta">
          {game.platforms.slice(0, 3).join(', ')}
          {game.platforms.length > 3 && ` +${game.platforms.length - 3}`}
        </div>
      </div>

      {/* Status badge */}
      <div className="d-none d-sm-flex align-items-center">
        {getStatusBadge(game)}
      </div>

      {/* Actions */}
      <div className="game-list-actions" onClick={e => e.stopPropagation()}>
        <button className="btn-icon" onClick={() => onView(game)} title="View details">
          <Info size={14} />
        </button>
        <button className="btn-icon" onClick={() => onEdit(game)} title="Edit">
          <Edit size={14} />
        </button>
        <button
          className="btn-icon"
          onClick={() => onDelete(game)}
          title="Delete"
          style={{ borderColor: 'rgba(231,76,60,0.3)', color: '#e74c3c' }}
        >
          <Trash2 size={14} />
        </button>
      </div>
    </div>
  );
}
