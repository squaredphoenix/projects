'use client';

import React from 'react';
import { Search, Grid, List, SlidersHorizontal, X } from 'lucide-react';
import { SortField } from '@/lib/types';
import { useGames } from '@/lib/GameContext';

export interface FilterBarState {
  search: string;
  platform: string;
  status: string;
  sort: SortField;
  viewMode: 'grid' | 'list';
}

interface FilterBarProps {
  filters: FilterBarState;
  onChange: (filters: FilterBarState) => void;
  showStatusFilter?: boolean;
  extraFilters?: React.ReactNode;
}

const SORT_OPTIONS: { value: SortField; label: string }[] = [
  { value: 'title_asc', label: 'A → Z' },
  { value: 'title_desc', label: 'Z → A' },
  { value: 'date_added', label: 'Date Added' },
  { value: 'completion_status', label: 'Completion Status' },
  { value: 'wishlist_priority', label: 'Wishlist Priority' },
];

const STATUS_OPTIONS = [
  { value: '', label: 'All Statuses' },
  { value: 'playing', label: 'Currently Playing' },
  { value: 'completed', label: 'Completed' },
  { value: 'completed100', label: '100% Completed' },
  { value: 'not_started', label: 'Not Started' },
];

const hasActiveFilters = (f: FilterBarState) => f.search || f.platform || f.status;

export default function FilterBar({ filters, onChange, showStatusFilter = true, extraFilters }: FilterBarProps) {
  const { platforms } = useGames();

  const set = (key: keyof FilterBarState, value: unknown) => {
    onChange({ ...filters, [key]: value });
  };

  const clearFilters = () => {
    onChange({ ...filters, search: '', platform: '', status: '' });
  };

  return (
    <div className="filter-bar">
      {/* Search */}
      <div className="search-container" style={{ flex: '1 1 200px' }}>
        <Search size={14} className="search-icon" />
        <input
          className="vgc-form-control form-control search-input"
          placeholder="Search games..."
          value={filters.search}
          onChange={e => set('search', e.target.value)}
        />
      </div>

      {/* Platform filter */}
      <select
        className="vgc-form-control form-control filter-select"
        value={filters.platform}
        onChange={e => set('platform', e.target.value)}
      >
        <option value="">All Platforms</option>
        {platforms.map(p => <option key={p} value={p}>{p}</option>)}
      </select>

      {/* Status filter */}
      {showStatusFilter && (
        <select
          className="vgc-form-control form-control filter-select"
          value={filters.status}
          onChange={e => set('status', e.target.value)}
        >
          {STATUS_OPTIONS.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
        </select>
      )}

      {extraFilters}

      {/* Sort */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 6, flexShrink: 0 }}>
        <SlidersHorizontal size={14} style={{ color: 'var(--text-secondary)' }} />
        <select
          className="vgc-form-control form-control filter-select"
          value={filters.sort}
          onChange={e => set('sort', e.target.value as SortField)}
          style={{ minWidth: 160 }}
        >
          {SORT_OPTIONS.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
        </select>
      </div>

      {/* View mode toggle */}
      <div style={{ display: 'flex', gap: 4, flexShrink: 0 }}>
        <button
          className={`btn-icon ${filters.viewMode === 'grid' ? 'active' : ''}`}
          onClick={() => set('viewMode', 'grid')}
          title="Grid view"
        >
          <Grid size={14} />
        </button>
        <button
          className={`btn-icon ${filters.viewMode === 'list' ? 'active' : ''}`}
          onClick={() => set('viewMode', 'list')}
          title="List view"
        >
          <List size={14} />
        </button>
      </div>

      {/* Clear filters */}
      {hasActiveFilters(filters) && (
        <button
          className="btn-icon"
          onClick={clearFilters}
          title="Clear filters"
          style={{ borderColor: 'rgba(231,76,60,0.3)', color: '#e74c3c' }}
        >
          <X size={14} />
        </button>
      )}
    </div>
  );
}
