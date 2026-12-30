import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import './globals.css';

const title = 'BD Pharmacy — Offline-first pharmacy management for Windows';
const description =
  'Billing, batch and expiry tracking, supplier ledgers, stock alerts, staff payroll, finance, audit trail and backups in one offline desktop app for your pharmacy. Free download from GitHub Releases.';

// Optional: set NEXT_PUBLIC_SITE_URL at build time so Open Graph image paths resolve to absolute URLs.
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL;

export const metadata: Metadata = {
  ...(siteUrl ? { metadataBase: new URL(siteUrl) } : {}),
  title,
  description,
  applicationName: 'BD Pharmacy',
  keywords: [
    'BD Pharmacy',
    'pharmacy management software',
    'offline pharmacy software',
    'POS billing',
    'batch expiry tracking',
    'Windows pharmacy app',
    'Bangladesh pharmacy software',
  ],
  openGraph: {
    title,
    description,
    type: 'website',
    siteName: 'BD Pharmacy',
    images: [{ url: '/screenshots/dashboard.png', width: 1440, height: 900, alt: 'BD Pharmacy dashboard' }],
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description,
    images: ['/screenshots/dashboard.png'],
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
