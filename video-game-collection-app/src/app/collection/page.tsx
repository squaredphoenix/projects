'use client';

import React, { useState, useMemo } from 'react';
import { useGames } from '@/lib/GameContext';
import GameGrid from '@/components/games/GameGrid';
import FilterBar, { FilterBarState } from '@/components/games/FilterBar';
import GameFormModal from '@/components/games/GameFormModal';
import { sortGames, filterGames } from '@/lib/storage';
import { Plus } from 'lucide-react';

export default function CollectionPage() {
  const { games, settings, isLoaded } = useGames();
  const [showAdd, setShowAdd] = useState(false);
  const [filters, setFilters] = useState<FilterBarState>({
    search: '',
    platform: '',
    status: '',
    sort: settings.defaultSort,
    viewMode: settings.defaultView,
  });

  const ownedGames = useMemo(() => games.filter(g => g.status.owned), [games]);

  const filteredGames = useMemo(() => {
    let result = filterGames(ownedGames, {
      search: filters.search,
      platforms: filters.platform ? [filters.platform] : [],
      playingOnly: filters.status === 'playing' || undefined,
      completedOnly: filters.status === 'completed' || undefined,
      completed100Only: filters.status === 'completed100' || undefined,
      incompleteOnly: filters.status === 'not_started' || undefined,
    });
    return sortGames(result, filters.sort);
  }, [ownedGames, filters]);

  if (!isLoaded) {
    return (
      <div className="loading-spinner">
        <div className="spinner-border text-primary" role="status" />
      </div>
    );
  }

  return (
    <div>
      <div className="page-header">
        <div>
          <h1>My Collection</h1>
          <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', margin: 0 }}>
            {ownedGames.length} game{ownedGames.length !== 1 ? 's' : ''} owned
          </p>
        </div>
        <button className="btn-vgc-primary d-flex align-items-center gap-2" onClick={() => setShowAdd(true)}>
          <Plus size={16} /> Add Game
        </button>
      </div>

      <FilterBar filters={filters} onChange={setFilters} />

      <div style={{ marginBottom: '0.75rem', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
        Showing {filteredGames.length} of {ownedGames.length} games
      </div>

      <GameGrid
        games={filteredGames}
        viewMode={filters.viewMode}
        emptyMessage="No games match your filters"
        emptySubtext="Try adjusting your search or clearing the filters."
      />

      <GameFormModal
        show={showAdd}
        onHide={() => setShowAdd(false)}
        mode="add"
        defaultOwned={true}
      />
    </div>
  );
}
