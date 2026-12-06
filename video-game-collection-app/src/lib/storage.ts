'use client';

import { Game, AppSettings, SortField } from './types';
import { SAMPLE_GAMES } from '@/data/sampleGames';
import { DEFAULT_PLATFORMS } from '@/data/platforms';

const STORAGE_KEYS = {
  GAMES: 'vgc_games',
  SETTINGS: 'vgc_settings',
} as const;

const DEFAULT_SETTINGS: AppSettings = {
  theme: 'dark',
  defaultView: 'grid',
  defaultSort: 'title_asc',
  customPlatforms: [],
};

function isLocalStorageAvailable(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    const testKey = '__vgc_test__';
    localStorage.setItem(testKey, '1');
    localStorage.removeItem(testKey);
    return true;
  } catch {
    return false;
  }
}

export function loadGames(): Game[] {
  if (!isLocalStorageAvailable()) return SAMPLE_GAMES;
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.GAMES);
    if (!raw) {
      saveGames(SAMPLE_GAMES);
      return SAMPLE_GAMES;
    }
    const parsed = JSON.parse(raw) as Game[];
    return Array.isArray(parsed) ? parsed : SAMPLE_GAMES;
  } catch {
    return SAMPLE_GAMES;
  }
}

export function saveGames(games: Game[]): void {
  if (!isLocalStorageAvailable()) return;
  try {
    localStorage.setItem(STORAGE_KEYS.GAMES, JSON.stringify(games));
  } catch (e) {
    console.error('Failed to save games:', e);
  }
}

export function loadSettings(): AppSettings {
  if (!isLocalStorageAvailable()) return DEFAULT_SETTINGS;
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.SETTINGS);
    if (!raw) return DEFAULT_SETTINGS;
    const parsed = JSON.parse(raw) as Partial<AppSettings>;
    return { ...DEFAULT_SETTINGS, ...parsed };
  } catch {
    return DEFAULT_SETTINGS;
  }
}

export function saveSettings(settings: AppSettings): void {
  if (!isLocalStorageAvailable()) return;
  try {
    localStorage.setItem(STORAGE_KEYS.SETTINGS, JSON.stringify(settings));
  } catch (e) {
    console.error('Failed to save settings:', e);
  }
}

export function clearAllData(): void {
  if (!isLocalStorageAvailable()) return;
  localStorage.removeItem(STORAGE_KEYS.GAMES);
  localStorage.removeItem(STORAGE_KEYS.SETTINGS);
}

export function getAllPlatforms(settings: AppSettings): string[] {
  return [...DEFAULT_PLATFORMS, ...settings.customPlatforms];
}

// Game CRUD helpers
export function addGame(games: Game[], game: Game): Game[] {
  return [...games, game];
}

export function updateGame(games: Game[], updated: Game): Game[] {
  return games.map(g => g.id === updated.id ? updated : g);
}

export function deleteGame(games: Game[], id: string): Game[] {
  return games.filter(g => g.id !== id);
}

export function getGameById(games: Game[], id: string): Game | undefined {
  return games.find(g => g.id === id);
}

// Sorting
export function sortGames(games: Game[], sortField: SortField): Game[] {
  return [...games].sort((a, b) => {
    switch (sortField) {
      case 'title_asc':
        return a.title.localeCompare(b.title);
      case 'title_desc':
        return b.title.localeCompare(a.title);
      case 'date_added':
        return (b.dateAdded || '').localeCompare(a.dateAdded || '');
      case 'completion_status': {
        const rank = (g: Game) =>
          g.status.completed100 ? 3 : g.status.completed ? 2 : g.status.playing ? 1 : 0;
        return rank(b) - rank(a);
      }
      case 'wishlist_priority': {
        const p: Record<string, number> = { High: 3, Medium: 2, Low: 1 };
        return (p[b.wishlistPriority ?? ''] ?? 0) - (p[a.wishlistPriority ?? ''] ?? 0);
      }
      default:
        return a.title.localeCompare(b.title);
    }
  });
}

// Filtering
export function filterGames(games: Game[], filters: {
  search?: string;
  platforms?: string[];
  playingOnly?: boolean;
  completedOnly?: boolean;
  completed100Only?: boolean;
  incompleteOnly?: boolean;
}): Game[] {
  return games.filter(g => {
    if (filters.search) {
      const q = filters.search.toLowerCase();
      if (!g.title.toLowerCase().includes(q) &&
          !g.platforms.some(p => p.toLowerCase().includes(q))) {
        return false;
      }
    }
    if (filters.platforms?.length) {
      if (!g.platforms.some(p => filters.platforms!.includes(p))) return false;
    }
    if (filters.playingOnly && !g.status.playing) return false;
    if (filters.completedOnly && !g.status.completed) return false;
    if (filters.completed100Only && !g.status.completed100) return false;
    if (filters.incompleteOnly && (g.status.completed || g.status.completed100)) return false;
    return true;
  });
}

// Stats
export function computeStats(games: Game[]) {
  const owned = games.filter(g => g.status.owned);
  const wishlist = games.filter(g => g.status.wishlist);
  const playing = owned.filter(g => g.status.playing);
  const completed = owned.filter(g => g.status.completed);
  const completed100 = owned.filter(g => g.status.completed100);
  const notStarted = owned.filter(g => !g.status.playing && !g.status.completed);
  const completionPercentage = owned.length > 0
    ? Math.round((completed.length / owned.length) * 100)
    : 0;

  return {
    total: games.length,
    owned: owned.length,
    wishlist: wishlist.length,
    playing: playing.length,
    completed: completed.length,
    completed100: completed100.length,
    notStarted: notStarted.length,
    completionPercentage,
  };
}
