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

/** Developer contact details shown in the landing page's Contact section. */
export const DEVELOPER = {
  name: 'Mazidullah Haque Bappy',
  phoneDisplay: '01995-106573',
  phoneHref: 'tel:+8801995106573',
  whatsappNumber: '8801995106573',
  whatsappUrl: 'https://wa.me/8801995106573',
  photo: '/developer.jpg',
} as const;
