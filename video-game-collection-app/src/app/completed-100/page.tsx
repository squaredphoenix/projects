'use client';

import React, { useState, useMemo } from 'react';
import { useGames } from '@/lib/GameContext';
import GameGrid from '@/components/games/GameGrid';
import FilterBar, { FilterBarState } from '@/components/games/FilterBar';
import { sortGames, filterGames } from '@/lib/storage';

export default function Completed100Page() {
  const { games, settings, isLoaded } = useGames();
  const [filters, setFilters] = useState<FilterBarState>({
    search: '',
    platform: '',
    status: '',
    sort: settings.defaultSort,
    viewMode: settings.defaultView,
  });

  const games100 = useMemo(
    () => games.filter(g => g.status.owned && g.status.completed100),
    [games]
  );

  const filteredGames = useMemo(() => {
    const result = filterGames(games100, {
      search: filters.search,
      platforms: filters.platform ? [filters.platform] : [],
    });
    return sortGames(result, filters.sort);
  }, [games100, filters]);

  if (!isLoaded) return <div className="loading-spinner"><div className="spinner-border text-primary" role="status" /></div>;

  return (
    <div>
      <div className="page-header">
        <div>
          <h1>⭐ 100% Completed</h1>
          <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', margin: 0 }}>
            {games100.length} game{games100.length !== 1 ? 's' : ''} at 100%
          </p>
        </div>
      </div>

      <FilterBar filters={filters} onChange={setFilters} showStatusFilter={false} />

      <GameGrid
        games={filteredGames}
        viewMode={filters.viewMode}
        emptyMessage="No 100% completions yet"
        emptySubtext="When you achieve 100% completion on a game, it will appear here."
      />
    </div>
  );
}
