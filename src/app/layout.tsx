import type { Metadata, Viewport } from 'next';
import './globals.css';
import Navbar from '@/components/Navbar';
import PlayerProvider from '@/components/PlayerProvider';

const appName = process.env.NEXT_PUBLIC_APP_NAME || 'SerenityKit';

export const metadata: Metadata = {
  title: appName,
  description: 'Meditation & wellness app — starter kit. For educational purposes; not medical advice.',
  manifest: '/manifest.json',
};

export const viewport: Viewport = {
  themeColor: '#6366f1',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen">
        <PlayerProvider>
          <Navbar />
          <main className="mx-auto max-w-screen-lg px-4 pb-28 pt-20">{children}</main>
        </PlayerProvider>
      </body>
    </html>
  );
}
