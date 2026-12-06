'use client';

import React, { useState, useMemo } from 'react';
import { useGames } from '@/lib/GameContext';
import GameGrid from '@/components/games/GameGrid';
import FilterBar, { FilterBarState } from '@/components/games/FilterBar';
import GameFormModal from '@/components/games/GameFormModal';
import { sortGames, filterGames } from '@/lib/storage';
import { Plus } from 'lucide-react';

const PRIORITY_OPTIONS = [
  { value: '', label: 'All Priorities' },
  { value: 'High', label: '🔴 High' },
  { value: 'Medium', label: '🟡 Medium' },
  { value: 'Low', label: '⚪ Low' },
];

export default function WishlistPage() {
  const { games, settings, isLoaded } = useGames();
  const [showAdd, setShowAdd] = useState(false);
  const [priorityFilter, setPriorityFilter] = useState('');
  const [filters, setFilters] = useState<FilterBarState>({
    search: '',
    platform: '',
    status: '',
    sort: 'wishlist_priority',
    viewMode: settings.defaultView,
  });

  const wishlistGames = useMemo(
    () => games.filter(g => g.status.wishlist && !g.status.owned),
    [games]
  );

  const filteredGames = useMemo(() => {
    let result = filterGames(wishlistGames, {
      search: filters.search,
      platforms: filters.platform ? [filters.platform] : [],
    });
    if (priorityFilter) {
      result = result.filter(g => g.wishlistPriority === priorityFilter);
    }
    return sortGames(result, filters.sort);
  }, [wishlistGames, filters, priorityFilter]);

  if (!isLoaded) return <div className="loading-spinner"><div className="spinner-border text-primary" role="status" /></div>;

  return (
    <div>
      <div className="page-header">
        <div>
          <h1>♥ Wishlist</h1>
          <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', margin: 0 }}>
            {wishlistGames.length} game{wishlistGames.length !== 1 ? 's' : ''} on your wishlist
          </p>
        </div>
        <button className="btn-vgc-primary d-flex align-items-center gap-2" onClick={() => setShowAdd(true)}>
          <Plus size={16} /> Add to Wishlist
        </button>
      </div>

      <FilterBar
        filters={filters}
        onChange={setFilters}
        showStatusFilter={false}
        extraFilters={
          <select
            className="vgc-form-control form-control filter-select"
            value={priorityFilter}
            onChange={e => setPriorityFilter(e.target.value)}
          >
            {PRIORITY_OPTIONS.map(o => (
              <option key={o.value} value={o.value}>{o.label}</option>
            ))}
          </select>
        }
      />

      {/* Priority breakdown */}
      {wishlistGames.length > 0 && (
        <div className="d-flex gap-3 mb-4 flex-wrap">
          {[
            { label: '🔴 High', value: 'High', color: '#e74c3c' },
            { label: '🟡 Medium', value: 'Medium', color: '#f39c12' },
            { label: '⚪ Low', value: 'Low', color: '#95a5a6' },
          ].map(p => {
            const count = wishlistGames.filter(g => g.wishlistPriority === p.value).length;
            return (
              <button
                key={p.value}
                onClick={() => setPriorityFilter(priorityFilter === p.value ? '' : p.value)}
                style={{
                  padding: '0.4rem 0.875rem',
                  background: priorityFilter === p.value ? `${p.color}22` : 'var(--bg-card)',
                  border: `1px solid ${priorityFilter === p.value ? p.color : 'var(--border-color)'}`,
                  borderRadius: 'var(--radius-md)',
                  color: priorityFilter === p.value ? p.color : 'var(--text-secondary)',
                  fontSize: '0.8rem',
                  fontWeight: 600,
                  cursor: 'pointer',
                  transition: 'all 0.2s ease',
                }}
              >
                {p.label} ({count})
              </button>
            );
          })}
        </div>
      )}

      <GameGrid
        games={filteredGames}
        viewMode={filters.viewMode}
        emptyMessage="Your wishlist is empty"
        emptySubtext='Add games you want to buy using the "Add to Wishlist" button.'
        showMoveToCollection={true}
      />

      <GameFormModal
        show={showAdd}
        onHide={() => setShowAdd(false)}
        mode="add"
        defaultOwned={false}
        defaultWishlist={true}
      />
    </div>
  );
}
