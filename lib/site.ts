export const GITHUB_URL = 'https://github.com/mazidullah/bd-pharmacy-release';
export const RELEASES_URL = `${GITHUB_URL}/releases`;
export const DOWNLOAD_URL = `${GITHUB_URL}/releases/latest`;
export const APP_VERSION = '1.0.0';

/** Ordered screenshot slugs; titles and blurbs per language live in lib/content.ts. */
export const SCREENSHOT_SLUGS = [
  'dashboard',
  'pos',
  'sales',
  'returns',
  'purchases',
  'expiry',
  'stock',
  'alerts',
  'masters',
  'employees',
  'finance',
  'audit',
  'settings',
  'login',
] as const;

export type ShotSlug = (typeof SCREENSHOT_SLUGS)[number];

export function screenshotSrc(slug: ShotSlug): string {
  return `/screenshots/${slug}.png`;
}