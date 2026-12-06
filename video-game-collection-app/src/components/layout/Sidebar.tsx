'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard,
  Library,
  Gamepad2,
  CheckCircle,
  Star,
  Heart,
  Settings,
  X,
  Joystick,
} from 'lucide-react';
import { useGames } from '@/lib/GameContext';

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

interface NavItem {
  href: string;
  icon: React.ReactNode;
  label: string;
  badgeKey?: keyof ReturnType<typeof useGames>['stats'];
}

const navItems: NavItem[] = [
  { href: '/', icon: <LayoutDashboard size={16} />, label: 'Dashboard' },
  { href: '/collection', icon: <Library size={16} />, label: 'My Collection', badgeKey: 'owned' },
  { href: '/playing', icon: <Gamepad2 size={16} />, label: 'Currently Playing', badgeKey: 'playing' },
  { href: '/completed', icon: <CheckCircle size={16} />, label: 'Completed Games', badgeKey: 'completed' },
  { href: '/completed-100', icon: <Star size={16} />, label: '100% Completed', badgeKey: 'completed100' },
  { href: '/wishlist', icon: <Heart size={16} />, label: 'Wishlist', badgeKey: 'wishlist' },
];

export default function Sidebar({ isOpen, onClose }: SidebarProps) {
  const pathname = usePathname();
  const { stats } = useGames();

  return (
    <>
      {/* Backdrop for mobile */}
      <div
        className={`sidebar-backdrop ${isOpen ? 'visible' : ''}`}
        onClick={onClose}
      />

      <aside className={`app-sidebar ${isOpen ? 'open' : ''}`}>
        {/* Brand */}
        <div className="sidebar-brand">
          <div className="sidebar-brand-icon">
            <Joystick size={20} />
          </div>
          <div>
            <div className="sidebar-brand-text">Game Vault</div>
            <div className="sidebar-brand-sub">Collection Manager</div>
          </div>
          {/* Mobile close button */}
          <button
            className="btn-icon ms-auto d-lg-none"
            onClick={onClose}
            aria-label="Close sidebar"
            style={{ background: 'none', border: 'none' }}
          >
            <X size={16} />
          </button>
        </div>

        {/* Navigation */}
        <nav className="sidebar-nav">
          <div className="sidebar-section-label">Navigation</div>

          {navItems.map(item => {
            const isActive = item.href === '/' ? pathname === '/' : pathname.startsWith(item.href);
            const badgeCount = item.badgeKey ? stats[item.badgeKey] : undefined;

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`sidebar-link ${isActive ? 'active' : ''}`}
                onClick={onClose}
              >
                <span className="sidebar-link-icon">{item.icon}</span>
                <span>{item.label}</span>
                {badgeCount !== undefined && badgeCount > 0 && (
                  <span className="sidebar-link-badge">{badgeCount}</span>
                )}
              </Link>
            );
          })}

          <div className="sidebar-section-label mt-3">System</div>

          <Link
            href="/settings"
            className={`sidebar-link ${pathname.startsWith('/settings') ? 'active' : ''}`}
            onClick={onClose}
          >
            <span className="sidebar-link-icon"><Settings size={16} /></span>
            <span>Settings</span>
          </Link>
        </nav>

        {/* Footer stats */}
        <div className="sidebar-footer">
          <div style={{ fontSize: '0.7rem', color: 'var(--text-secondary)', textAlign: 'center' }}>
            <div style={{ fontWeight: 700, color: 'var(--accent-primary)', fontSize: '1rem' }}>
              {stats.owned}
            </div>
            games in collection
          </div>
        </div>
      </aside>
    </>
  );
}
