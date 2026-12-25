import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import { SiteFooter } from '../components/SiteFooter';
import { SiteHeader } from '../components/SiteHeader';
import './globals.css';

export const viewport: Viewport = {
  themeColor: '#232323',
  colorScheme: 'dark',
};

export const metadata: Metadata = {
  metadataBase: new URL('https://dronepath.dev'),
  title: {
    default: 'Drone Path: Free DJI Flight Replay, Map Overlay & SRT to GPX',
    template: '%s · Drone Path',
  },
  description:
    'Free, open-source DJI app and CLI: replay flights in 2D/3D, render flight-path animations, convert DJI .SRT/MP4 to GPX/KML, and search clips by map.',
  authors: [{ name: 'Manuel Warum', url: 'https://github.com/MrManny' }],
  creator: 'Manuel Warum',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://dronepath.dev/',
    siteName: 'Drone Path',
    title: 'Drone Path: Free DJI Flight Replay, Map Overlay & SRT to GPX',
    description:
      'Free, open-source DJI app and CLI: replay flights in 2D/3D, render flight-path animations, convert DJI .SRT/MP4 to GPX/KML, and search clips by map.',
    images: [
      {
        url: '/images/app-archive-workspace.jpg',
        width: 1600,
        height: 950,
        alt: 'Drone Path Desktop Archive with date-grouped flight rows and recording-start bubbles on a satellite map',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Drone Path – Free flight path map overlays for DJI drone videos',
    description:
      'Free, open-source desktop app, CLI, and MCP server that turn DJI drone telemetry into map overlay videos and GPX/KML tracks.',
    images: ['/images/app-archive-workspace.jpg'],
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <SiteHeader />
        <main id="main-content" className="site-main" tabIndex={-1}>
          {children}
        </main>
        <SiteFooter />
      </body>
    </html>
  );
}
