import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { Analytics } from '@vercel/analytics/next';
import '../globals.css';
import { getContent } from '@/lib/content';

const content = getContent('bn');

// Optional: set NEXT_PUBLIC_SITE_URL at build time so Open Graph image paths resolve to absolute URLs.
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL;

export const metadata: Metadata = {
  ...(siteUrl ? { metadataBase: new URL(siteUrl) } : {}),
  title: content.meta.title,
  description: content.meta.description,
  applicationName: 'BD Pharmacy',
  keywords: content.meta.keywords,
  ...(siteUrl ? { alternates: { canonical: '/bn/', languages: { en: '/', bn: '/bn/' } } } : {}),
  openGraph: {
    title: content.meta.title,
    description: content.meta.description,
    type: 'website',
    siteName: 'BD Pharmacy',
    locale: 'bn_BD',
    images: [{ url: '/screenshots/dashboard.png', width: 1440, height: 900, alt: content.meta.ogAlt }],
  },
  twitter: {
    card: 'summary_large_image',
    title: content.meta.title,
    description: content.meta.description,
    images: ['/screenshots/dashboard.png'],
  },
};

export default function BengaliRootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="bn">
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  );
}