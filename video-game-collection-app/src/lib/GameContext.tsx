'use client';

import React, { createContext, useContext, useState, useEffect, useCallback, ReactNode } from 'react';
import { v4 as uuidv4 } from 'uuid';
import { Game, AppSettings, SortField } from './types';
import {
  loadGames,
  saveGames,
  loadSettings,
  saveSettings,
  addGame,
  updateGame,
  deleteGame,
  computeStats,
  getAllPlatforms,
} from './storage';

interface GameContextValue {
  games: Game[];
  settings: AppSettings;
  stats: ReturnType<typeof computeStats>;
  platforms: string[];
  isLoaded: boolean;

  addGame: (game: Omit<Game, 'id'>) => Game;
  updateGame: (game: Game) => void;
  deleteGame: (id: string) => void;
  moveToCollection: (id: string) => void;

  updateSettings: (settings: AppSettings) => void;
  addCustomPlatform: (platform: string) => void;

  exportData: () => string;
  importData: (json: string) => { success: boolean; message: string };
  clearAllData: () => void;
}

const GameContext = createContext<GameContextValue | null>(null);

export function GameProvider({ children }: { children: ReactNode }) {
  const [games, setGames] = useState<Game[]>([]);
  const [settings, setSettings] = useState<AppSettings>({
    theme: 'dark',
    defaultView: 'grid',
    defaultSort: 'title_asc' as SortField,
    customPlatforms: [],
  });
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setGames(loadGames());
    setSettings(loadSettings());
    setIsLoaded(true);
  }, []);

  const handleAddGame = useCallback((gameData: Omit<Game, 'id'>): Game => {
    const game: Game = {
      ...gameData,
      id: uuidv4(),
      dateAdded: gameData.dateAdded || new Date().toISOString().split('T')[0],
    };
    setGames(prev => {
      const updated = addGame(prev, game);
      saveGames(updated);
      return updated;
    });
    return game;
  }, []);

  const handleUpdateGame = useCallback((game: Game) => {
    setGames(prev => {
      const updated = updateGame(prev, game);
      saveGames(updated);
      return updated;
    });
  }, []);

  const handleDeleteGame = useCallback((id: string) => {
    setGames(prev => {
      const updated = deleteGame(prev, id);
      saveGames(updated);
      return updated;
    });
  }, []);

  const handleMoveToCollection = useCallback((id: string) => {
    setGames(prev => {
      const updated = prev.map(g => {
        if (g.id !== id) return g;
        return {
          ...g,
          status: { ...g.status, owned: true, wishlist: false },
          wishlistPriority: null,
        };
      });
      saveGames(updated);
      return updated;
    });
  }, []);

  const handleUpdateSettings = useCallback((newSettings: AppSettings) => {
    setSettings(newSettings);
    saveSettings(newSettings);
  }, []);

  const handleAddCustomPlatform = useCallback((platform: string) => {
    setSettings(prev => {
      const updated = { ...prev, customPlatforms: [...prev.customPlatforms, platform] };
      saveSettings(updated);
      return updated;
    });
  }, []);

  const handleExportData = useCallback(() => {
    return JSON.stringify({ games, settings, exportedAt: new Date().toISOString() }, null, 2);
  }, [games, settings]);

  const handleImportData = useCallback((jsonString: string): { success: boolean; message: string } => {
    try {
      const data = JSON.parse(jsonString);
      if (data.games && Array.isArray(data.games)) {
        setGames(data.games);
        saveGames(data.games);
      }
      if (data.settings) {
        const merged = { ...settings, ...data.settings };
        setSettings(merged);
        saveSettings(merged);
      }
      return { success: true, message: `Imported ${data.games?.length ?? 0} games successfully.` };
    } catch (e) {
      return { success: false, message: `Import failed: ${e instanceof Error ? e.message : 'Invalid JSON'}` };
    }
  }, [settings]);

  const handleClearAllData = useCallback(() => {
    setGames([]);
    saveGames([]);
  }, []);

  const stats = computeStats(games);
  const platforms = getAllPlatforms(settings);

  return (
    <GameContext.Provider value={{
      games,
      settings,
      stats,
      platforms,
      isLoaded,
      addGame: handleAddGame,
      updateGame: handleUpdateGame,
      deleteGame: handleDeleteGame,
      moveToCollection: handleMoveToCollection,
      updateSettings: handleUpdateSettings,
      addCustomPlatform: handleAddCustomPlatform,
      exportData: handleExportData,
      importData: handleImportData,
      clearAllData: handleClearAllData,
    }}>
      {children}
    </GameContext.Provider>
  );
}

export function useGames(): GameContextValue {
  const ctx = useContext(GameContext);
  if (!ctx) throw new Error('useGames must be used within GameProvider');
  return ctx;
}
