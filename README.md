# BD Pharmacy — Marketing Landing Page

- Release repository (downloads): <https://github.com/mazidullah/bd-pharmacy-release>
- Latest download: <https://github.com/mazidullah/bd-pharmacy-release/releases/latest>

## Tech stack

- Next.js 16 (App Router, static export) + React 19 + TypeScript
- Plain CSS in `app/globals.css` (no UI framework, no web fonts — builds fully offline)
- All copy and links live in `app/page.tsx` and `lib/site.ts`

## Run locally

```bash
npm install
npm run dev        # http://localhost:3000
```

## Production build

```bash
npm run build      # static site exported to ./out
```

`next.config.ts` sets `output: 'export'`, so `out/` is a plain static site (HTML, CSS, JS, PNGs). Upload it to any static host — GitHub Pages, Netlify, Vercel, Cloudflare Pages or a shared host.

### Deploying to a sub-path (e.g. GitHub Pages project site)

If the site is served from `https://<user>.github.io/<repo>/` instead of a domain root, add `basePath` and `assetPrefix` in `next.config.ts` and prefix the screenshot paths (`/screenshots/...`) with the same sub-path, or set `NEXT_PUBLIC_BASE_PATH` and use it in both places.

### Social preview URL

Open Graph image paths are relative. To resolve them to absolute URLs, set the site URL when building:

```bash
NEXT_PUBLIC_SITE_URL=https://your-domain.example npm run build
```

## Where things live

| Path | Purpose |
| --- | --- |
| `app/page.tsx` | All page sections: hero, stats, features, gallery, modules, download, FAQ, footer |
| `app/layout.tsx` | Metadata, Open Graph / Twitter tags, root layout |
| `app/globals.css` | Full design system, responsive breakpoints and reduced-motion handling |
| `components/site-header.tsx` | Sticky header with navigation, GitHub and Download buttons |
| `components/screenshot-gallery.tsx` | Client component: interactive screenshot viewer with thumbnails |
| `lib/site.ts` | GitHub / Releases URLs and the screenshot list (slug, title, description) |
| `public/screenshots/` | 14 real app screenshots (1440 × 900 PNG) |
| `public/logo.svg`, `app/icon.svg` | Brand logo used in the header and footer, and as the browser favicon |
| `components/icons.tsx` | Inline SVG icons for the UI (no icon dependency) |

## Changing links

Edit `lib/site.ts`:

```ts
export const GITHUB_URL = 'https://github.com/mazidullah/bd-pharmacy-release';
export const RELEASES_URL = \`\${GITHUB_URL}/releases\`;
export const DOWNLOAD_URL = \`\${GITHUB_URL}/releases/latest\`;
```

Every "Download" button on the page uses `DOWNLOAD_URL`, so it always points at the newest published release of the release repository. The desktop app's `Auto Release` GitHub Actions workflow publishes each new Windows installer there automatically.

## Logo

The logo — a capsule-style medical cross split diagonally with a tablet dot — is shared with the desktop app. The same SVG lives in the app as `src/renderer/components/brand-logo.tsx`, `src/renderer/public/favicon.svg` and `build/icon.svg` / `build/icon.ico`. If you change it, update the app files too so both stay in sync.

## Replacing screenshots

Replace the PNG files in `public/screenshots/` keeping the same file names, or add/remove entries in `SCREENSHOTS` inside `lib/site.ts`. Screenshots were captured from the running desktop app at a 1440 × 900 viewport with the currency symbol set to `৳`.
