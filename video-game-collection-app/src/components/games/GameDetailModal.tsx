'use client';

import React from 'react';
import { Modal } from 'react-bootstrap';
import { Game } from '@/lib/types';
import { Gamepad2, Edit, Trash2, ArrowRight } from 'lucide-react';
import { getStatusBadge } from './GameCard';

interface GameDetailModalProps {
  show: boolean;
  onHide: () => void;
  game: Game | null;
  onEdit: (game: Game) => void;
  onDelete: (game: Game) => void;
  onMoveToCollection?: (game: Game) => void;
}

export default function GameDetailModal({
  show,
  onHide,
  game,
  onEdit,
  onDelete,
  onMoveToCollection,
}: GameDetailModalProps) {
  if (!game) return null;

  return (
    <Modal show={show} onHide={onHide} size="sm" centered>
      <Modal.Header closeButton>
        <Modal.Title style={{ fontSize: '1rem' }}>{game.title}</Modal.Title>
      </Modal.Header>

      <Modal.Body style={{ padding: '1.5rem' }}>
        <div className="d-flex gap-4">
          {/* Cover */}
          <div className="game-detail-cover" style={{ width: 140, minWidth: 140 }}>
            {game.coverImage ? (
              <img src={game.coverImage} alt={game.title} />
            ) : (
              <div style={{
                width: '100%', height: '100%',
                display: 'flex', flexDirection: 'column',
                alignItems: 'center', justifyContent: 'center',
                background: 'var(--bg-secondary)',
                color: 'var(--text-secondary)', gap: 8,
              }}>
                <Gamepad2 size={36} style={{ opacity: 0.3 }} />
                <span style={{ fontSize: '0.65rem', opacity: 0.5, textAlign: 'center', padding: '0 0.5rem' }}>
                  No cover
                </span>
              </div>
            )}
          </div>

          {/* Info */}
          <div style={{ flex: 1, minWidth: 0 }}>
            <h2 style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--text-primary)', marginBottom: '0.75rem' }}>
              {game.title}
            </h2>

            {/* Platforms */}
            <div style={{ marginBottom: '0.75rem' }}>
              <div className="detail-label">Platforms</div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.3rem', marginTop: '0.3rem' }}>
                {game.platforms.length > 0 ? game.platforms.map(p => (
                  <span
                    key={p}
                    style={{
                      fontSize: '0.72rem',
                      padding: '2px 8px',
                      background: 'rgba(124,111,205,0.12)',
                      border: '1px solid rgba(124,111,205,0.3)',
                      borderRadius: 20,
                      color: 'var(--accent-primary)',
                      fontWeight: 600,
                    }}
                  >
                    {p}
                  </span>
                )) : (
                  <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>—</span>
                )}
              </div>
            </div>

            {/* Collection status */}
            <div style={{ marginBottom: '0.75rem' }}>
              <div className="detail-label">Collection Status</div>
              <div style={{ marginTop: '0.3rem' }}>
                {game.status.owned && (
                  <span className="badge-status badge-completed" style={{ marginRight: 4 }}>In Collection</span>
                )}
                {game.status.wishlist && (
                  <span className="badge-status badge-wishlist" style={{ marginRight: 4 }}>On Wishlist</span>
                )}
                {game.wishlistPriority && (
                  <span className={`badge-status badge-priority-${game.wishlistPriority.toLowerCase()}`}>
                    {game.wishlistPriority} Priority
                  </span>
                )}
              </div>
            </div>

            {/* Play status */}
            {game.status.owned && (
              <div>
                <div className="detail-label">Play Status</div>
                <div style={{ marginTop: '0.3rem' }}>
                  {getStatusBadge(game)}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Completion toggles */}
        {game.status.owned && (
          <div style={{ marginTop: '1.25rem', display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
            <div
              className={`completion-toggle ${game.status.completed ? 'active-completed' : ''}`}
              style={{ cursor: 'default', flex: 1, minWidth: 140 }}
            >
              <span style={{ fontSize: '1.1rem' }}>{game.status.completed ? '✅' : '☐'}</span>
              <div>
                <div className="toggle-label">Completed</div>
              </div>
            </div>
            <div
              className={`completion-toggle ${game.status.completed100 ? 'active-100' : ''}`}
              style={{ cursor: 'default', flex: 1, minWidth: 140 }}
            >
              <span style={{ fontSize: '1.1rem' }}>{game.status.completed100 ? '⭐' : '☐'}</span>
              <div>
                <div className="toggle-label">100% Completed</div>
              </div>
            </div>
          </div>
        )}
      </Modal.Body>

      <Modal.Footer>
        {game.status.wishlist && !game.status.owned && onMoveToCollection && (
          <button
            className="btn-vgc-secondary me-auto d-flex align-items-center gap-2"
            onClick={() => { onMoveToCollection(game); onHide(); }}
          >
            <ArrowRight size={14} /> Move to Collection
          </button>
        )}
        <button
          className="btn-vgc-secondary d-flex align-items-center gap-2"
          onClick={() => { onHide(); onEdit(game); }}
        >
          <Edit size={14} /> Edit
        </button>
        <button
          className="btn-vgc-danger d-flex align-items-center gap-2"
          onClick={() => { onHide(); onDelete(game); }}
        >
          <Trash2 size={14} /> Delete
        </button>
      </Modal.Footer>
    </Modal>
  );
}
