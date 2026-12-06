import type { Metadata } from 'next';
import Sidebar from '@/components/Sidebar';
import './globals.css';

export const metadata: Metadata = {
  title: 'Job Tracker',
  description: 'Track and manage your job applications.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" data-bs-theme="dark">
      <body>
        <div className="app-shell">
          <Sidebar />
          <main className="main-content">
            <div className="page-content">{children}</div>
          </main>
        </div>
      </body>
    </html>
  );
}
