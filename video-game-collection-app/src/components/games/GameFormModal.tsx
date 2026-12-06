'use client';

import React, { useState, useEffect } from 'react';
import { Modal, Form, Alert } from 'react-bootstrap';
import { Game, WishlistPriority } from '@/lib/types';
import { useGames } from '@/lib/GameContext';

interface GameFormModalProps {
  show: boolean;
  onHide: () => void;
  mode: 'add' | 'edit';
  game?: Game;
  defaultOwned?: boolean;
  defaultWishlist?: boolean;
}

function emptyGame(defaultOwned = true, defaultWishlist = false): Omit<Game, 'id'> {
  return {
    title: '',
    coverImage: '',
    platforms: [],
    status: {
      owned: defaultOwned,
      wishlist: defaultWishlist,
      playing: false,
      completed: false,
      completed100: false,
    },
    dateAdded: '',
    wishlistPriority: null,
  };
}

export default function GameFormModal({
  show,
  onHide,
  mode,
  game,
  defaultOwned = true,
  defaultWishlist = false,
}: GameFormModalProps) {
  const { addGame, updateGame, platforms } = useGames();
  const [formData, setFormData] = useState<Omit<Game, 'id'>>(emptyGame(defaultOwned, defaultWishlist));
  const [error, setError] = useState('');

  useEffect(() => {
    if (show) {
      if (mode === 'edit' && game) {
        const { id: _, ...rest } = game;
        setFormData(rest);
      } else {
        setFormData(emptyGame(defaultOwned, defaultWishlist));
      }
      setError('');
    }
  }, [show, mode, game, defaultOwned, defaultWishlist]);

  const togglePlatform = (platform: string) => {
    setFormData(prev => ({
      ...prev,
      platforms: prev.platforms.includes(platform)
        ? prev.platforms.filter(p => p !== platform)
        : [...prev.platforms, platform],
    }));
  };

  const handleCompletedChange = (checked: boolean) => {
    setFormData(prev => ({
      ...prev,
      status: {
        ...prev.status,
        completed: checked,
        completed100: checked ? prev.status.completed100 : false,
      },
    }));
  };

  const handleCompleted100Change = (checked: boolean) => {
    setFormData(prev => ({
      ...prev,
      status: {
        ...prev.status,
        completed100: checked,
        completed: checked ? true : prev.status.completed,
      },
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.title.trim()) {
      setError('Game title is required.');
      return;
    }
    if (!formData.status.owned && !formData.status.wishlist) {
      setError('Game must be in your collection or on your wishlist.');
      return;
    }
    if (mode === 'add') {
      addGame(formData);
    } else if (mode === 'edit' && game) {
      updateGame({ ...formData, id: game.id });
    }
    onHide();
  };

  return (
    <Modal show={show} onHide={onHide} size="lg" centered scrollable>
      <Modal.Header closeButton>
        <Modal.Title>{mode === 'add' ? 'Add Game' : `Edit: ${game?.title}`}</Modal.Title>
      </Modal.Header>

      <Form onSubmit={handleSubmit}>
        <Modal.Body style={{ padding: '1.5rem' }}>
          {error && (
            <Alert variant="danger" dismissible onClose={() => setError('')} className="mb-3">
              {error}
            </Alert>
          )}

          {/* Title */}
          <div className="mb-3">
            <div className="vgc-label">Title *</div>
            <input
              className="vgc-form-control form-control"
              value={formData.title}
              onChange={e => setFormData(prev => ({ ...prev, title: e.target.value }))}
              placeholder="Game title"
              autoFocus
            />
          </div>

          {/* Cover Image */}
          <div className="mb-3">
            <div className="vgc-label">Cover Image URL</div>
            <input
              className="vgc-form-control form-control"
              value={formData.coverImage}
              onChange={e => setFormData(prev => ({ ...prev, coverImage: e.target.value }))}
              placeholder="https://example.com/cover.jpg"
            />
            {formData.coverImage && (
              <div style={{ marginTop: '0.5rem' }}>
                <img
                  src={formData.coverImage}
                  alt="Cover preview"
                  style={{
                    height: 80,
                    borderRadius: 'var(--radius-sm)',
                    border: '1px solid var(--border-color)',
                    objectFit: 'cover',
                  }}
                  onError={e => { (e.target as HTMLImageElement).style.display = 'none'; }}
                />
              </div>
            )}
          </div>

          {/* Platforms */}
          <div className="mb-4">
            <div className="vgc-label">Platforms</div>
            <div className="multi-select-container">
              {platforms.map(p => (
                <label key={p} className="multi-select-item">
                  <input
                    type="checkbox"
                    checked={formData.platforms.includes(p)}
                    onChange={() => togglePlatform(p)}
                  />
                  {p}
                </label>
              ))}
            </div>
            {formData.platforms.length > 0 && (
              <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginTop: '0.4rem' }}>
                Selected: {formData.platforms.join(', ')}
              </div>
            )}
          </div>

          {/* Collection status */}
          <div className="mb-3">
            <div className="vgc-label mb-2">Collection Status</div>
            <div className="d-flex gap-4">
              <Form.Check
                type="switch"
                id="status-owned"
                label="In My Collection"
                checked={formData.status.owned}
                onChange={e => setFormData(prev => ({
                  ...prev,
                  status: { ...prev.status, owned: e.target.checked },
                }))}
              />
              <Form.Check
                type="switch"
                id="status-wishlist"
                label="On Wishlist"
                checked={formData.status.wishlist}
                onChange={e => setFormData(prev => ({
                  ...prev,
                  status: { ...prev.status, wishlist: e.target.checked },
                }))}
              />
            </div>
          </div>

          {/* Play status — only shown when owned */}
          {formData.status.owned && (
            <div className="mb-3">
              <div className="vgc-label mb-2">Play Status</div>
              <div className="d-flex flex-column gap-2">
                <Form.Check
                  type="switch"
                  id="status-playing"
                  label="Currently Playing"
                  checked={formData.status.playing}
                  onChange={e => setFormData(prev => ({
                    ...prev,
                    status: { ...prev.status, playing: e.target.checked },
                  }))}
                />
                <div
                  className={`completion-toggle ${formData.status.completed ? 'active-completed' : ''}`}
                  onClick={() => handleCompletedChange(!formData.status.completed)}
                >
                  <input
                    type="checkbox"
                    className="toggle-checkbox"
                    checked={formData.status.completed}
                    onChange={e => handleCompletedChange(e.target.checked)}
                    onClick={e => e.stopPropagation()}
                  />
                  <div>
                    <div className="toggle-label">✓ Completed</div>
                    <div className="toggle-desc">I have finished the main story / credits</div>
                  </div>
                </div>
                <div
                  className={`completion-toggle ${formData.status.completed100 ? 'active-100' : ''}`}
                  onClick={() => handleCompleted100Change(!formData.status.completed100)}
                >
                  <input
                    type="checkbox"
                    className="toggle-checkbox"
                    checked={formData.status.completed100}
                    onChange={e => handleCompleted100Change(e.target.checked)}
                    onClick={e => e.stopPropagation()}
                  />
                  <div>
                    <div className="toggle-label">⭐ 100% Completed</div>
                    <div className="toggle-desc">All achievements, trophies, or content completed</div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Wishlist priority — only shown when on wishlist */}
          {formData.status.wishlist && (
            <div className="mb-3">
              <div className="vgc-label">Wishlist Priority</div>
              <select
                className="vgc-form-control form-control"
                value={formData.wishlistPriority ?? ''}
                onChange={e => setFormData(prev => ({
                  ...prev,
                  wishlistPriority: (e.target.value as WishlistPriority) || null,
                }))}
              >
                <option value="">No priority</option>
                <option value="High">High</option>
                <option value="Medium">Medium</option>
                <option value="Low">Low</option>
              </select>
            </div>
          )}
        </Modal.Body>

        <Modal.Footer>
          <button type="button" className="btn-vgc-secondary" onClick={onHide}>
            Cancel
          </button>
          <button type="submit" className="btn-vgc-primary">
            {mode === 'add' ? 'Add Game' : 'Save Changes'}
          </button>
        </Modal.Footer>
      </Form>
    </Modal>
  );
}
