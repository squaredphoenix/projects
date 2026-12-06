'use client';

import React, { useState, useMemo } from 'react';
import { useGames } from '@/lib/GameContext';
import GameGrid from '@/components/games/GameGrid';
import FilterBar, { FilterBarState } from '@/components/games/FilterBar';
import { sortGames, filterGames } from '@/lib/storage';

export default function CompletedPage() {
  const { games, settings, isLoaded } = useGames();
  const [filters, setFilters] = useState<FilterBarState>({
    search: '',
    platform: '',
    status: '',
    sort: settings.defaultSort,
    viewMode: settings.defaultView,
  });

  const completedGames = useMemo(
    () => games.filter(g => g.status.owned && g.status.completed),
    [games]
  );

  const filteredGames = useMemo(() => {
    const result = filterGames(completedGames, {
      search: filters.search,
      platforms: filters.platform ? [filters.platform] : [],
    });
    return sortGames(result, filters.sort);
  }, [completedGames, filters]);

  if (!isLoaded) return <div className="loading-spinner"><div className="spinner-border text-primary" role="status" /></div>;

  return (
    <div>
      <div className="page-header">
        <div>
          <h1>Completed Games</h1>
          <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', margin: 0 }}>
            {completedGames.length} game{completedGames.length !== 1 ? 's' : ''} completed
          </p>
        </div>
      </div>

      <FilterBar filters={filters} onChange={setFilters} showStatusFilter={false} />

      <GameGrid
        games={filteredGames}
        viewMode={filters.viewMode}
        emptyMessage="No completed games yet"
        emptySubtext="Mark games as completed in their details to see them here."
      />
    </div>
  );
}
