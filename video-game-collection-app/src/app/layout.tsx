import type { Metadata } from 'next';
import './globals.css';
import { GameProvider } from '@/lib/GameContext';
import AppLayout from '@/components/layout/AppLayout';

export const metadata: Metadata = {
  title: 'Game Vault – Video Game Collection Manager',
  description: 'Track your personal video game collection, wishlist, and completion progress.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-theme="dark">
      <body>
        <GameProvider>
          <AppLayout>
            {children}
          </AppLayout>
        </GameProvider>
      </body>
    </html>
  );
}
