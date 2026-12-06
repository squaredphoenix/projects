'use client';

import React from 'react';
import { Game } from '@/lib/types';
import { Gamepad2, Edit, Trash2, Info } from 'lucide-react';

interface GameCardProps {
  game: Game;
  onView: (game: Game) => void;
  onEdit: (game: Game) => void;
  onDelete: (game: Game) => void;
}

export function getStatusBadge(game: Game) {
  if (game.status.completed100) {
    return <span className="badge-status badge-100">⭐ 100%</span>;
  }
  if (game.status.completed) {
    return <span className="badge-status badge-completed">✓ Done</span>;
  }
  if (game.status.playing) {
    return <span className="badge-status badge-playing">▶ Playing</span>;
  }
  if (game.status.wishlist && !game.status.owned) {
    return <span className="badge-status badge-wishlist">♥ Wishlist</span>;
  }
  return <span className="badge-status badge-not-started">○ Not Started</span>;
}

export default function GameCard({ game, onView, onEdit, onDelete }: GameCardProps) {
  return (
    <div className="game-card" onClick={() => onView(game)}>
      {/* Cover */}
      <div className="game-card-cover">
        {game.coverImage ? (
          <img src={game.coverImage} alt={game.title} loading="lazy" />
        ) : (
          <div className="game-card-cover-placeholder">
            <Gamepad2 size={32} style={{ opacity: 0.3 }} />
            <span style={{ opacity: 0.5 }}>{game.title}</span>
          </div>
        )}

        {/* Badges */}
        <div className="game-card-badges">
          {game.status.completed100 && (
            <span className="badge-status badge-100">⭐</span>
          )}
          {game.status.completed && !game.status.completed100 && (
            <span className="badge-status badge-completed">✓</span>
          )}
          {game.status.playing && (
            <span className="badge-status badge-playing">▶</span>
          )}
        </div>
      </div>

      {/* Body */}
      <div className="game-card-body">
        <div className="game-card-title">{game.title}</div>
        <div className="game-card-platform">
          {game.platforms.slice(0, 2).join(' · ')}
          {game.platforms.length > 2 && ` +${game.platforms.length - 2}`}
        </div>
        <div className="game-card-status">
          {getStatusBadge(game)}
          {game.wishlistPriority && (
            <span className={`badge-status badge-priority-${game.wishlistPriority.toLowerCase()}`}>
              {game.wishlistPriority}
            </span>
          )}
        </div>
      </div>

      {/* Action overlay */}
      <div
        style={{
          position: 'absolute',
          top: '0.5rem',
          left: '0.5rem',
          display: 'flex',
          gap: '0.3rem',
          opacity: 0,
          transition: 'opacity 0.2s ease',
        }}
        className="game-card-actions"
      >
        <button
          className="btn-icon"
          onClick={e => { e.stopPropagation(); onView(game); }}
          title="View details"
          style={{ width: 28, height: 28 }}
        >
          <Info size={12} />
        </button>
        <button
          className="btn-icon"
          onClick={e => { e.stopPropagation(); onEdit(game); }}
          title="Edit"
          style={{ width: 28, height: 28 }}
        >
          <Edit size={12} />
        </button>
        <button
          className="btn-icon"
          onClick={e => { e.stopPropagation(); onDelete(game); }}
          title="Delete"
          style={{ width: 28, height: 28, borderColor: 'rgba(231,76,60,0.4)', color: '#e74c3c' }}
        >
          <Trash2 size={12} />
        </button>
      </div>

      <style>{`
        .game-card:hover .game-card-actions { opacity: 1 !important; }
      `}</style>
    </div>
  );
}
