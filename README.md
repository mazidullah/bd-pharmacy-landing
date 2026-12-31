# BD Pharmacy — Marketing Landing Page

- Release repository (downloads): <https://github.com/mazidullah/bd-pharmacy-release>
- Latest download: <https://github.com/mazidullah/bd-pharmacy-release/releases/latest>

## Tech stack

- Next.js 16 (App Router, static export) + React 19 + TypeScript
- Plain CSS in `app/globals.css` (no UI framework, no web fonts — builds fully offline)
- All copy and links live in `lib/content.ts` (English + Bengali) and `lib/site.ts`

## Pages

| URL | File | Language |
| --- | --- | --- |
| `/` | `app/(en)/page.tsx` | English (`<html lang="en">`) |
| `/bn/` | `app/(bn)/bn/page.tsx` | Bengali (`<html lang="bn">`) |

Both pages are the same `components/landing-page.tsx` component rendered with `locale="en"` or `locale="bn"`; every string comes from `lib/content.ts`. Each route has its own root layout (`app/(en)/layout.tsx`, `app/(bn)/layout.tsx`) so the `<html lang>` attribute and the page metadata are correct for each language. The header has a language switch that links to the other version (`/bn/` ⇄ `/`).

`next.config.ts` sets `output: 'export'` and `trailingSlash: true`, so the build writes `out/index.html` for English and `out/bn/index.html` for Bengali. Links between the two versions are plain anchors (`/` and `/bn/`).

## Run locally

```bash
npm install
npm run dev        # http://localhost:3000  (Bengali: http://localhost:3000/bn/)
```

## Production build

```bash
npm run build      # static site exported to ./out
```

`out/` is a plain static site (HTML, CSS, JS, PNGs). Upload it to any static host — GitHub Pages, Netlify, Vercel, Cloudflare Pages or a shared host. Keep the `bn/` folder next to `index.html`.

### Deploying to a sub-path (e.g. GitHub Pages project site)

If the site is served from `https://<user>.github.io/<repo>/` instead of a domain root, add `basePath` and `assetPrefix` in `next.config.ts` and prefix the screenshot paths (`/screenshots/...`) with the same sub-path, or set `NEXT_PUBLIC_BASE_PATH` and use it in both places. The language-switch links in `lib/content.ts` (`switchHref`) would also need the sub-path prefix.

### Social preview URL

Open Graph image paths are relative. To resolve them to absolute URLs (and emit canonical / `hreflang` alternates), set the site URL when building:

```bash
NEXT_PUBLIC_SITE_URL=https://your-domain.example npm run build
```

## Contact form (Supabase)

The "Contact us" section on both language pages has a message form (name, mobile, optional email, message) and a developer card (photo, name, mobile, call and WhatsApp buttons). Messages are inserted into a Supabase table called `contact_messages`.

1. **Create the table.** Open your Supabase project → **SQL Editor** → new query, paste `supabase/contact_messages.sql` and run it. It creates the table, enables Row Level Security and allows the public key to **insert only** — nobody with the public key can read, edit or delete messages. Read messages in the Supabase dashboard under **Table Editor → contact_messages**.
2. **Add the keys.** Copy `.env.example` to `.env.local` and fill in **Project Settings → API**:

   ```bash
   NEXT_PUBLIC_SUPABASE_URL=https://<project-ref>.supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY=<anon-or-publishable-key>
   ```

   Use the public anon / publishable key, never the `service_role` key. On Vercel, add the same two variables under Project → Settings → Environment Variables (for Production, Preview and Development) and redeploy, because `NEXT_PUBLIC_*` values are baked in at build time. Without these variables the form shows an "Online messaging is not set up yet" note and visitors are pointed to phone/WhatsApp.

Developer details (name, phone, WhatsApp number, photo) live in `DEVELOPER` in `lib/site.ts`; the photo is `public/developer.jpg`. The same person's credit is shown in the desktop app's Settings page, so keep the two in sync.

## Analytics (Vercel Web Analytics)

The page uses [Vercel Web Analytics](https://vercel.com/docs/analytics) through the `@vercel/analytics` package. `<Analytics />` from `@vercel/analytics/next` is rendered in both root layouts (`app/(en)/layout.tsx` and `app/(bn)/layout.tsx`), so page views are tracked for the English and Bengali pages alike.

- On Vercel, the client script `/_vercel/insights/script.js` is served automatically once Web Analytics is enabled for the project in the Vercel dashboard; no extra config is needed in this repo.
- On other static hosts the script request simply 404s and no data is collected; the page itself is unaffected.
- The package is a client component, so the analytics script is not in the exported HTML — it is injected at runtime from the JavaScript bundle.

## Where things live

| Path | Purpose |
| --- | --- |
| `lib/content.ts` | All copy for both languages: `SITE_CONTENT` (`en`, `bn`), the `SiteContent` type and `getContent(locale)`. Sections: hero, stats, features, screenshots (titles + blurbs), modules, download, FAQ, contact, footer, metadata |
| `lib/site.ts` | GitHub / Releases URLs, the ordered screenshot slugs (`SCREENSHOT_SLUGS`, `ShotSlug`, `screenshotSrc(slug)`) and developer contact details (`DEVELOPER`) |
| `components/landing-page.tsx` | Server component that renders the whole page (hero, stats, features, gallery, modules, download, FAQ, contact, footer) from the content object |
| `components/contact-section.tsx` | Client component: Contact us form (saves to Supabase) and developer card with photo, mobile, call and WhatsApp links |
| `lib/supabase.ts` | Reads the `NEXT_PUBLIC_SUPABASE_*` env vars and inserts a message into `contact_messages` through Supabase's REST API |
| `supabase/contact_messages.sql` | One-time SQL for the Supabase SQL Editor: table, constraints and insert-only RLS policy |
| `public/developer.jpg` | Developer photo shown in the developer card |
| `app/(en)/layout.tsx`, `app/(en)/page.tsx` | English root layout (metadata, Open Graph / Twitter tags) and page |
| `app/(bn)/layout.tsx`, `app/(bn)/bn/page.tsx` | Bengali root layout (metadata, Open Graph / Twitter tags) and page |
| `app/globals.css` | Full design system, responsive breakpoints, Bengali typography overrides (`html[lang="bn"]`) and reduced-motion handling |
| `components/site-header.tsx` | Sticky header with navigation, language switch, GitHub and Download buttons |
| `components/screenshot-gallery.tsx` | Client component: interactive screenshot viewer with side arrow buttons, keyboard arrows (← / →) and thumbnails; wraps around through all screenshots |
| `public/screenshots/` | 14 real app screenshots (1440 × 900 PNG) |
| `public/logo.svg`, `app/icon.svg` | Brand logo used in the header and footer, and as the browser favicon |
| `components/icons.tsx` | Inline SVG icons for the UI (no icon dependency) |

## Changing links

Edit `lib/site.ts`:

```ts
export const GITHUB_URL = 'https://github.com/mazidullah/bd-pharmacy-release';
export const RELEASES_URL = `${GITHUB_URL}/releases`;
export const DOWNLOAD_URL = `${GITHUB_URL}/releases/latest`;
```

Every "Download" button on the page uses `DOWNLOAD_URL`, so it always points at the newest published release of the release repository. The desktop app's `Auto Release` GitHub Actions workflow publishes each new Windows installer there automatically.

## Editing copy / translations

- Change English text in `SITE_CONTENT.en` and Bengali text in `SITE_CONTENT.bn` inside `lib/content.ts`. Both objects share the same `SiteContent` shape, so TypeScript flags any missing or misnamed field.
- The screenshot section lists its `shots` in display order; `assertShots` checks at build time that both languages describe the same slugs in the same order as `SCREENSHOT_SLUGS` in `lib/site.ts`.
- Strings with placeholders: `screenshots.altTemplate` uses `{title}` and `footer.copyright` uses `{year}`.
- When adding copy to one language, add the matching field to the other language too.

## Logo

The logo — a capsule-style medical cross split diagonally with a tablet dot — is shared with the desktop app. The same SVG lives in the app as `src/renderer/components/brand-logo.tsx`, `src/renderer/public/favicon.svg` and `build/icon.svg` / `build/icon.ico`. If you change it, update the app files too so both stay in sync.

## Replacing screenshots

Replace the PNG files in `public/screenshots/` keeping the same file names, or add/remove entries in `SCREENSHOT_SLUGS` inside `lib/site.ts` and add/remove the matching shot (title + blurb) in both languages in `lib/content.ts`. Screenshots were captured from the running desktop app at a 1440 × 900 viewport with the currency symbol set to `৳`.