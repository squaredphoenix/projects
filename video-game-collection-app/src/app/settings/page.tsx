'use client';

import React, { useState, useRef } from 'react';
import { Row, Col, Alert, Modal } from 'react-bootstrap';
import { useGames } from '@/lib/GameContext';
import { AppSettings } from '@/lib/types';
import {
  Sun, Moon, Grid, List, Download, Upload, Trash2, Plus, AlertTriangle,
} from 'lucide-react';

export default function SettingsPage() {
  const { settings, updateSettings, addCustomPlatform, exportData, importData, clearAllData, games } = useGames();
  const [alert, setAlert] = useState<{ type: 'success' | 'danger'; msg: string } | null>(null);
  const [newPlatform, setNewPlatform] = useState('');
  const [showClearConfirm, setShowClearConfirm] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const showAlert = (type: 'success' | 'danger', msg: string) => {
    setAlert({ type, msg });
    setTimeout(() => setAlert(null), 4000);
  };

  const set = <K extends keyof AppSettings>(key: K, value: AppSettings[K]) => {
    updateSettings({ ...settings, [key]: value });
  };

  const handleExport = () => {
    const data = exportData();
    const blob = new Blob([data], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `game-vault-export-${new Date().toISOString().split('T')[0]}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showAlert('success', 'Collection exported successfully!');
  };

  const handleImport = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = ev => {
      const result = importData(ev.target?.result as string);
      showAlert(result.success ? 'success' : 'danger', result.message);
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  const handleAddPlatform = () => {
    const p = newPlatform.trim();
    if (!p) return;
    addCustomPlatform(p);
    setNewPlatform('');
    showAlert('success', `Platform "${p}" added.`);
  };

  const handleClearData = () => {
    clearAllData();
    setShowClearConfirm(false);
    showAlert('success', 'All collection data cleared.');
  };

  return (
    <div>
      <div className="page-header">
        <h1>Settings</h1>
      </div>

      {alert && (
        <Alert variant={alert.type} dismissible onClose={() => setAlert(null)} className="mb-4">
          {alert.msg}
        </Alert>
      )}

      <Row className="g-4">
        {/* Appearance */}
        <Col xs={12} lg={6}>
          <div className="vgc-card" style={{ padding: '1.5rem' }}>
            <h2 style={{ fontSize: '1rem', fontWeight: 700, marginBottom: '1.25rem', color: 'var(--text-primary)' }}>
              Appearance
            </h2>

            <div className="mb-4">
              <div className="vgc-label mb-2">Theme</div>
              <div className="d-flex gap-2">
                <button
                  className="btn-vgc-secondary d-flex align-items-center gap-2"
                  onClick={() => set('theme', 'dark')}
                  style={settings.theme === 'dark' ? {
                    background: 'linear-gradient(135deg, var(--accent-primary), var(--accent-secondary))',
                    border: 'none',
                    color: 'white',
                  } : {}}
                >
                  <Moon size={14} /> Dark
                </button>
                <button
                  className="btn-vgc-secondary d-flex align-items-center gap-2"
                  onClick={() => set('theme', 'light')}
                  style={settings.theme === 'light' ? {
                    background: 'linear-gradient(135deg, var(--accent-primary), var(--accent-secondary))',
                    border: 'none',
                    color: 'white',
                  } : {}}
                >
                  <Sun size={14} /> Light
                </button>
              </div>
            </div>

            <div className="mb-4">
              <div className="vgc-label mb-2">Default Collection View</div>
              <div className="d-flex gap-2">
                <button
                  className="btn-vgc-secondary d-flex align-items-center gap-2"
                  onClick={() => set('defaultView', 'grid')}
                  style={settings.defaultView === 'grid' ? {
                    background: 'linear-gradient(135deg, var(--accent-primary), var(--accent-secondary))',
                    border: 'none',
                    color: 'white',
                  } : {}}
                >
                  <Grid size={14} /> Grid
                </button>
                <button
                  className="btn-vgc-secondary d-flex align-items-center gap-2"
                  onClick={() => set('defaultView', 'list')}
                  style={settings.defaultView === 'list' ? {
                    background: 'linear-gradient(135deg, var(--accent-primary), var(--accent-secondary))',
                    border: 'none',
                    color: 'white',
                  } : {}}
                >
                  <List size={14} /> List
                </button>
              </div>
            </div>

            <div>
              <div className="vgc-label mb-2">Default Sort</div>
              <select
                className="vgc-form-control form-control"
                value={settings.defaultSort}
                onChange={e => set('defaultSort', e.target.value as AppSettings['defaultSort'])}
              >
                <option value="title_asc">Title A–Z</option>
                <option value="title_desc">Title Z–A</option>
                <option value="date_added">Date Added</option>
                <option value="completion_status">Completion Status</option>
              </select>
            </div>
          </div>
        </Col>

        {/* Data management */}
        <Col xs={12} lg={6}>
          <div className="vgc-card" style={{ padding: '1.5rem' }}>
            <h2 style={{ fontSize: '1rem', fontWeight: 700, marginBottom: '1.25rem', color: 'var(--text-primary)' }}>
              Data Management
            </h2>

            <div
              style={{
                padding: '0.875rem',
                background: 'var(--bg-secondary)',
                borderRadius: 'var(--radius-md)',
                border: '1px solid var(--border-color)',
                marginBottom: '1rem',
                fontSize: '0.8rem',
                color: 'var(--text-secondary)',
              }}
            >
              {games.length} games in your collection
            </div>

            <div className="d-flex flex-column gap-2 mb-4">
              <button
                className="btn-vgc-secondary d-flex align-items-center gap-2"
                onClick={handleExport}
              >
                <Download size={14} /> Export Collection to JSON
              </button>
              <button
                className="btn-vgc-secondary d-flex align-items-center gap-2"
                onClick={() => fileInputRef.current?.click()}
              >
                <Upload size={14} /> Import Collection from JSON
              </button>
              <input
                ref={fileInputRef}
                type="file"
                accept=".json"
                style={{ display: 'none' }}
                onChange={handleImport}
              />
            </div>

            <div style={{ borderTop: '1px solid var(--border-color)', paddingTop: '1rem' }}>
              <div className="vgc-label mb-2" style={{ color: '#e74c3c' }}>Danger Zone</div>
              <button
                className="btn-vgc-danger d-flex align-items-center gap-2"
                onClick={() => setShowClearConfirm(true)}
              >
                <Trash2 size={14} /> Clear All Collection Data
              </button>
            </div>
          </div>
        </Col>

        {/* Custom platforms */}
        <Col xs={12} lg={6}>
          <div className="vgc-card" style={{ padding: '1.5rem' }}>
            <h2 style={{ fontSize: '1rem', fontWeight: 700, marginBottom: '1.25rem', color: 'var(--text-primary)' }}>
              Custom Platforms
            </h2>

            <div className="d-flex gap-2 mb-3">
              <input
                className="vgc-form-control form-control"
                value={newPlatform}
                onChange={e => setNewPlatform(e.target.value)}
                placeholder="New platform name"
                onKeyDown={e => e.key === 'Enter' && handleAddPlatform()}
              />
              <button className="btn-vgc-primary d-flex align-items-center gap-1" onClick={handleAddPlatform}>
                <Plus size={14} /> Add
              </button>
            </div>

            {settings.customPlatforms.length > 0 ? (
              <div className="d-flex flex-wrap gap-2">
                {settings.customPlatforms.map(p => (
                  <span
                    key={p}
                    style={{
                      padding: '0.25rem 0.75rem',
                      background: 'rgba(124,111,205,0.15)',
                      border: '1px solid var(--accent-primary)',
                      borderRadius: 20,
                      fontSize: '0.75rem',
                      color: 'var(--accent-primary)',
                    }}
                  >
                    {p}
                  </span>
                ))}
              </div>
            ) : (
              <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>No custom platforms added yet.</p>
            )}
          </div>
        </Col>
      </Row>

      {/* Clear confirm modal */}
      <Modal show={showClearConfirm} onHide={() => setShowClearConfirm(false)} size="sm" centered>
        <Modal.Header closeButton>
          <Modal.Title>Clear Collection</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <div className="d-flex gap-3 align-items-start">
            <AlertTriangle size={24} style={{ color: '#e74c3c', flexShrink: 0, marginTop: 2 }} />
            <div>
              <p style={{ fontSize: '0.9rem', color: 'var(--text-primary)', marginBottom: '0.5rem' }}>
                This will permanently delete all <strong>{games.length}</strong> games from your collection.
              </p>
              <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', margin: 0 }}>
                Consider exporting first. This action cannot be undone.
              </p>
            </div>
          </div>
        </Modal.Body>
        <Modal.Footer>
          <button className="btn-vgc-secondary" onClick={() => setShowClearConfirm(false)}>Cancel</button>
          <button className="btn-vgc-danger" onClick={handleClearData}>Clear Everything</button>
        </Modal.Footer>
      </Modal>
    </div>
  );
}
