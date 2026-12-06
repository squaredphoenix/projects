'use client';

import React from 'react';
import { Modal } from 'react-bootstrap';
import { Game } from '@/lib/types';
import { AlertTriangle } from 'lucide-react';

interface DeleteConfirmModalProps {
  show: boolean;
  onHide: () => void;
  game: Game | null;
  onConfirm: (game: Game) => void;
}

export default function DeleteConfirmModal({ show, onHide, game, onConfirm }: DeleteConfirmModalProps) {
  if (!game) return null;

  return (
    <Modal show={show} onHide={onHide} size="sm" centered>
      <Modal.Header closeButton>
        <Modal.Title>Delete Game</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <div className="d-flex gap-3 align-items-start">
          <div style={{ color: '#e74c3c', flexShrink: 0, marginTop: 2 }}>
            <AlertTriangle size={24} />
          </div>
          <div>
            <p style={{ fontSize: '0.9rem', color: 'var(--text-primary)', marginBottom: '0.5rem' }}>
              Are you sure you want to delete <strong>{game.title}</strong>?
            </p>
            <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', margin: 0 }}>
              This action cannot be undone.
            </p>
          </div>
        </div>
      </Modal.Body>
      <Modal.Footer>
        <button className="btn-vgc-secondary" onClick={onHide}>
          Cancel
        </button>
        <button
          className="btn-vgc-danger"
          onClick={() => { onConfirm(game); onHide(); }}
        >
          Delete
        </button>
      </Modal.Footer>
    </Modal>
  );
}
