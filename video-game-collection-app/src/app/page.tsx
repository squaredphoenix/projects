'use client';

import React from 'react';
import { useGames } from '@/lib/GameContext';
import StatCards from '@/components/dashboard/StatCards';
import CollectionChart from '@/components/dashboard/CollectionChart';
import RecentGames from '@/components/dashboard/RecentGames';
import { ProgressBar } from 'react-bootstrap';
import { TrendingUp } from 'lucide-react';

export default function DashboardPage() {
  const { games, stats, isLoaded } = useGames();

  if (!isLoaded) {
    return (
      <div className="loading-spinner">
        <div className="spinner-border text-primary" role="status" />
        <span>Loading your collection...</span>
      </div>
    );
  }

  const ownedGames = games.filter(g => g.status.owned);
  const recentlyAdded = [...ownedGames]
    .sort((a, b) => (b.dateAdded || '').localeCompare(a.dateAdded || ''))
    .slice(0, 6);
  const currentlyPlaying = ownedGames.filter(g => g.status.playing).slice(0, 6);
  const recentlyCompleted = [...ownedGames.filter(g => g.status.completed)]
    .sort((a, b) => (b.dateAdded || '').localeCompare(a.dateAdded || ''))
    .slice(0, 6);
  const wishlistHighlights = games.filter(g => g.status.wishlist && !g.status.owned)
    .sort((a, b) => {
      const p: Record<string, number> = { High: 3, Medium: 2, Low: 1 };
      return (p[b.wishlistPriority ?? ''] ?? 0) - (p[a.wishlistPriority ?? ''] ?? 0);
    })
    .slice(0, 6);

  return (
    <div>
      {/* Welcome bar */}
      <div className="page-header">
        <div>
          <h1 style={{ fontSize: '1.5rem', fontWeight: 800, margin: 0 }}>
            Welcome back! 🎮
          </h1>
          <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', margin: '0.25rem 0 0' }}>
            Here's an overview of your gaming collection.
          </p>
        </div>
      </div>

      {/* Stats */}
      <StatCards stats={stats} />

      {/* Completion progress */}
      {stats.owned > 0 && (
        <div className="vgc-card mb-4" style={{ padding: '1.25rem' }}>
          <div className="d-flex align-items-center justify-content-between mb-2">
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontWeight: 700, color: 'var(--text-primary)' }}>
              <TrendingUp size={18} style={{ color: 'var(--accent-primary)' }} />
              Overall Completion
            </div>
            <span style={{ fontWeight: 800, fontSize: '1.25rem', color: 'var(--accent-primary)' }}>
              {stats.completionPercentage}%
            </span>
          </div>
          <ProgressBar now={stats.completionPercentage} style={{ height: 10 }} />
          <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginTop: '0.5rem' }}>
            {stats.completed} of {stats.owned} owned games completed
            {stats.completed100 > 0 && ` · ${stats.completed100} at 100%`}
          </div>
        </div>
      )}

      {/* Charts */}
      {stats.owned > 0 && (
        <div className="mb-4">
          <div className="section-heading">Collection Overview</div>
          <CollectionChart stats={stats} games={games} />
        </div>
      )}

      {/* Currently playing */}
      {currentlyPlaying.length > 0 && (
        <div className="mb-4">
          <RecentGames games={currentlyPlaying} title="▶ Currently Playing" />
        </div>
      )}

      {/* Recently added */}
      {recentlyAdded.length > 0 && (
        <div className="mb-4">
          <RecentGames games={recentlyAdded} title="🕒 Recently Added" />
        </div>
      )}

      {/* Recently completed */}
      {recentlyCompleted.length > 0 && (
        <div className="mb-4">
          <RecentGames games={recentlyCompleted} title="✓ Recently Completed" />
        </div>
      )}

      {/* Wishlist highlights */}
      {wishlistHighlights.length > 0 && (
        <div className="mb-4">
          <RecentGames games={wishlistHighlights} title="♥ Wishlist Highlights" />
        </div>
      )}

      {/* Empty state */}
      {stats.owned === 0 && stats.wishlist === 0 && (
        <div className="empty-state" style={{ marginTop: '2rem' }}>
          <div className="empty-state-icon" style={{ width: 80, height: 80 }}>
            <span style={{ fontSize: '2rem' }}>🎮</span>
          </div>
          <h3>Your collection is empty</h3>
          <p>Start by adding your first game using the "Add Game" button above.</p>
        </div>
      )}
    </div>
  );
}
