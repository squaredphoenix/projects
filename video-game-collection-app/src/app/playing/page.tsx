'use client';

import React, { useState, useMemo } from 'react';
import { useGames } from '@/lib/GameContext';
import GameGrid from '@/components/games/GameGrid';
import FilterBar, { FilterBarState } from '@/components/games/FilterBar';
import { sortGames, filterGames } from '@/lib/storage';

export default function PlayingPage() {
  const { games, settings, isLoaded } = useGames();
  const [filters, setFilters] = useState<FilterBarState>({
    search: '',
    platform: '',
    status: '',
    sort: settings.defaultSort,
    viewMode: settings.defaultView,
  });

  const playingGames = useMemo(() => games.filter(g => g.status.owned && g.status.playing), [games]);

  const filteredGames = useMemo(() => {
    const result = filterGames(playingGames, {
      search: filters.search,
      platforms: filters.platform ? [filters.platform] : [],
    });
    return sortGames(result, filters.sort);
  }, [playingGames, filters]);

  if (!isLoaded) return <div className="loading-spinner"><div className="spinner-border text-primary" role="status" /></div>;

  return (
    <div>
      <div className="page-header">
        <div>
          <h1>Currently Playing</h1>
          <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', margin: 0 }}>
            {playingGames.length} game{playingGames.length !== 1 ? 's' : ''} in progress
          </p>
        </div>
      </div>

      <FilterBar filters={filters} onChange={setFilters} showStatusFilter={false} />

      <GameGrid
        games={filteredGames}
        viewMode={filters.viewMode}
        emptyMessage="Nothing playing right now"
        emptySubtext="Mark a game as 'Currently Playing' in its status to see it here."
      />
    </div>
  );
}
