'use client';

import React, { useState, useEffect } from 'react';
import { Menu, Plus } from 'lucide-react';
import Sidebar from './Sidebar';
import { usePathname } from 'next/navigation';
import { useGames } from '@/lib/GameContext';
import GameFormModal from '@/components/games/GameFormModal';

const PAGE_TITLES: Record<string, string> = {
  '/': 'Dashboard',
  '/collection': 'My Collection',
  '/playing': 'Currently Playing',
  '/completed': 'Completed Games',
  '/completed-100': '100% Completed',
  '/wishlist': 'Wishlist',
  '/settings': 'Settings',
};

export default function AppLayout({ children }: { children: React.ReactNode }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [showAddGame, setShowAddGame] = useState(false);
  const pathname = usePathname();
  const { settings } = useGames();

  // Apply theme
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', settings.theme);
  }, [settings.theme]);

  const pageTitle = PAGE_TITLES[pathname] ?? 'Game Vault';

  const isWishlistPage = pathname === '/wishlist';

  return (
    <div className="app-layout">
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      <div className="app-main">
        <header className="app-topbar">
          <button
            className="sidebar-toggle"
            onClick={() => setSidebarOpen(true)}
            aria-label="Open sidebar"
          >
            <Menu size={18} />
          </button>
          <span className="page-title">{pageTitle}</span>
          <div className="topbar-actions">
            {!isWishlistPage && (
              <button
                className="btn-vgc-primary d-flex align-items-center gap-2"
                onClick={() => setShowAddGame(true)}
              >
                <Plus size={16} />
                <span className="d-none d-sm-inline">Add Game</span>
              </button>
            )}
          </div>
        </header>

        <main className="app-content">
          {children}
        </main>
      </div>

      {showAddGame && (
        <GameFormModal
          show={showAddGame}
          onHide={() => setShowAddGame(false)}
          mode="add"
          defaultOwned={!isWishlistPage}
        />
      )}
    </div>
  );
}
