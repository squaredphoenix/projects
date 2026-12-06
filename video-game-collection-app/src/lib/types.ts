export type Platform =
  | 'PC (Windows)'
  | 'PC (Linux)'
  | 'Steam Deck'
  | 'PlayStation 1'
  | 'PlayStation 2'
  | 'PlayStation 3'
  | 'PlayStation 4'
  | 'PlayStation 5'
  | 'Xbox'
  | 'Xbox 360'
  | 'Xbox One'
  | 'Xbox Series X|S'
  | 'Nintendo Entertainment System'
  | 'Super Nintendo'
  | 'Nintendo 64'
  | 'GameCube'
  | 'Wii'
  | 'Wii U'
  | 'Nintendo Switch'
  | 'Nintendo Switch 2'
  | 'Game Boy'
  | 'Game Boy Color'
  | 'Game Boy Advance'
  | 'Nintendo DS'
  | 'Nintendo 3DS'
  | 'PlayStation Portable'
  | 'PlayStation Vita'
  | 'Mobile (Android)'
  | 'Mobile (iOS)'
  | string;

export type WishlistPriority = 'Low' | 'Medium' | 'High';

export interface GameStatus {
  owned: boolean;
  wishlist: boolean;
  playing: boolean;
  completed: boolean;
  completed100: boolean;
}

export interface Game {
  id: string;
  title: string;
  coverImage: string;
  platforms: Platform[];
  status: GameStatus;
  dateAdded: string;
  wishlistPriority: WishlistPriority | null;
}

export interface AppSettings {
  theme: 'dark' | 'light';
  defaultView: 'grid' | 'list';
  defaultSort: SortField;
  customPlatforms: string[];
}

export type SortField =
  | 'title_asc'
  | 'title_desc'
  | 'date_added'
  | 'completion_status'
  | 'wishlist_priority';

export interface CollectionStats {
  total: number;
  owned: number;
  wishlist: number;
  playing: number;
  completed: number;
  completed100: number;
  notStarted: number;
  completionPercentage: number;
}
