import { SiteHeader } from '@/components/site-header';
import { ScreenshotGallery } from '@/components/screenshot-gallery';
import {
  ArrowRightIcon,
  BellIcon,
  BoxIcon,
  CalendarIcon,
  ChartIcon,
  CheckIcon,
  DownloadIcon,
  GithubIcon,
  KeyboardIcon,
  LockIcon,
  ShieldIcon,
  TruckIcon,
  UsersIcon,
  WindowsIcon,
} from '@/components/icons';
import { DOWNLOAD_URL, GITHUB_URL, RELEASES_URL, SCREENSHOTS } from '@/lib/site';

const STATS = [
  { value: '23,900+', label: 'medicines in the built-in catalog' },
  { value: '13', label: 'connected modules in one install' },
  { value: '100%', label: 'offline — data stays on your PC' },
  { value: '৳', label: 'Taka-ready, or any currency symbol' },
];

const FEATURES = [
  {
    icon: KeyboardIcon,
    title: 'Keyboard-first POS',
    body: 'Search or scan a medicine, press Enter and the earliest-expiring batch is added for you. Line discounts, hold & resume and thermal receipts keep the queue moving.',
  },
  {
    icon: CalendarIcon,
    title: 'Batch & expiry control',
    body: 'Every unit is tracked by batch, rack and expiry date. Near-expiry batches are flagged at billing, and returns always go back to the original batch.',
  },
  {
    icon: TruckIcon,
    title: 'Supplier GRN & ledgers',
    body: 'Goods-received notes create or top up batches and update supplier dues on the spot. Payments, purchase history and draft purchase orders live in one place.',
  },
  {
    icon: BellIcon,
    title: 'Alerts & reorder',
    body: 'Short items and near-expiry stock surface on the dashboard before they become a problem — with draft purchase orders ready to send to suppliers.',
  },
  {
    icon: BoxIcon,
    title: 'Stock you can trust',
    body: 'Filter by company, generic, rack, batch or expiry window. See valuation at cost and MRP, and adjust stock with a reason that is written to the audit log.',
  },
  {
    icon: UsersIcon,
    title: 'Staff & payroll',
    body: 'Employee profiles, attendance and shifts, advances, leave approvals and salary payouts that post straight to payroll expenses.',
  },
  {
    icon: ChartIcon,
    title: 'Finance & real profit',
    body: 'Sales, dues, purchases, returns, COGS, expenses and owner drawings combine into a daily dashboard with trends and top-selling medicines.',
  },
  {
    icon: ShieldIcon,
    title: 'Audit trail & backups',
    body: 'An append-only log records every login, override, void, refund and restore. Automatic backups and CSV, XLSX and PDF exports keep you covered.',
  },
];

const MODULES: [string, string][] = [
  ['Dashboard', 'Daily KPIs, profit, cash flow and top medicines in one view.'],
  ['New Sale (POS)', 'FEFO batch selection, discounts, partial payment, held bills and receipts.'],
  ['Sales & Invoices', 'Invoice search, due collection, void with audit and receipt reprint.'],
  ['Sales Returns', 'Invoice-linked and walk-in returns with stock restored to the original batch.'],
  ['Purchases & GRN', 'Goods receipts that create batches, plus supplier dues and payments.'],
  ['Expiry Claims', 'Near-expiry claims settled by credit note, cash refund or replacement stock.'],
  ['Stock', 'Batch, rack and expiry views with cost / MRP valuation and adjustments.'],
  ['Alerts & Reorder', 'Short items and near-expiry warnings, with draft purchase orders.'],
  ['Masters', 'Customers, suppliers, companies, generics, types and medicines.'],
  ['Employees', 'Profiles, attendance, advances, leave and salary payouts.'],
  ['Finance', 'Expenses, owner withdrawals and employee advances.'],
  ['Audit Log', 'Immutable record of logins, overrides, voids, refunds and adjustments.'],
  ['Settings & Backup', 'Store profile, receipts, staff accounts, backups and data exports.'],
];

const DOWNLOAD_POINTS = [
  'Windows 10 / 11 (64-bit) installer',
  'Runs fully offline — no internet needed',
  'Your shop data stays on your computer',
  'New versions published on GitHub Releases',
];

const FAQS = [
  {
    q: 'Does BD Pharmacy need an internet connection?',
    a: 'No. Billing, stock, payroll, finance and reports all run locally on your computer with a built-in SQLite database. You only need internet to download the installer or a new release.',
  },
  {
    q: 'How do I install it?',
    a: 'Click the Download button, grab the latest BD Pharmacy setup file from GitHub Releases and run it. The installer lets you choose the installation folder and creates a desktop shortcut. On first launch, a short setup wizard creates your shop profile and admin login.',
  },
  {
    q: 'Where is my data stored, and how do I back it up?',
    a: 'Everything is saved locally on your PC. Settings & Backup lets you take manual backups, turn on automatic backups at a fixed interval, and restore with integrity checks. You can also export data as CSV, XLSX and PDF.',
  },
  {
    q: 'Can I use Bangladeshi Taka on invoices and receipts?',
    a: 'Yes. The currency symbol, tax, invoice prefix and receipt footer are editable under Settings & receipt, so your invoices and thermal receipts can show amounts in Taka or any other currency you choose.',
  },
  {
    q: 'What happens when a new version is released?',
    a: 'New versions are published on GitHub Releases. Download and run the latest installer — your existing shop data stays on your computer between updates.',
  },
  {
    q: 'Who can see sensitive actions like voids and price overrides?',
    a: 'Every login, override, void, refund, stock adjustment and restore is written to the append-only Audit Log. Staff accounts with their own roles and PINs are managed from Settings.',
  },
];

export default function HomePage() {
  return (
    <div id="top">
      <SiteHeader />

      <main>
        {/* ---------- Hero ---------- */}
        <section className="hero">
          <div className="hero-bg" aria-hidden="true" />
          <div className="container">
            <div className="hero-copy">
              <span className="eyebrow-pill">
                <span className="pulse-dot" aria-hidden="true" />
                Offline-first pharmacy management for Windows
              </span>
              <h1>
                Run your <span className="grad">whole pharmacy</span> from one screen.
              </h1>
              <p className="hero-lede">
                BD Pharmacy brings billing, batch &amp; expiry tracking, supplier ledgers, stock alerts, staff payroll,
                finance and backups into one fast desktop app — installed on your PC and fully offline.
              </p>
              <div className="hero-cta">
                <a className="btn btn-primary btn-lg" href={DOWNLOAD_URL} target="_blank" rel="noreferrer">
                  <WindowsIcon />
                  Download for Windows
                </a>
                <a className="btn btn-ghost btn-lg" href={GITHUB_URL} target="_blank" rel="noreferrer">
                  <GithubIcon />
                  View on GitHub
                </a>
              </div>
              <ul className="hero-meta">
                <li>
                  <CheckIcon /> Free download
                </li>
                <li>
                  <CheckIcon /> Windows 10 / 11 (64-bit)
                </li>
                <li>
                  <CheckIcon /> Works without internet
                </li>
              </ul>
            </div>

            <div className="hero-visual">
              <div className="shot-frame hero-frame">
                <div className="shot-bar" aria-hidden="true">
                  <span className="dot dot-red" />
                  <span className="dot dot-amber" />
                  <span className="dot dot-green" />
                  <span className="shot-title">BD Pharmacy — Dashboard</span>
                </div>
                <img
                  src="/screenshots/dashboard.png"
                  alt="BD Pharmacy dashboard showing today's sales, profit, a twelve-day sales chart and top medicines"
                  width={1440}
                  height={900}
                />
              </div>
              <div className="float-chip chip-a">
                <span className="chip-ico">
                  <CalendarIcon />
                </span>
                <div>
                  <strong>FEFO batch picks</strong>
                  <span>Earliest expiry sold first</span>
                </div>
              </div>
              <div className="float-chip chip-b">
                <span className="chip-ico">
                  <LockIcon />
                </span>
                <div>
                  <strong>Private &amp; offline</strong>
                  <span>Data stays on your PC</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ---------- Stats ---------- */}
        <section className="stats-section" aria-label="BD Pharmacy at a glance">
          <div className="container">
            <div className="stats">
              {STATS.map((stat) => (
                <div className="stat" key={stat.label}>
                  <span className="stat-value">{stat.value}</span>
                  <span className="stat-label">{stat.label}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ---------- Features ---------- */}
        <section id="features" className="section">
          <div className="container">
            <div className="section-head">
              <span className="eyebrow">Why BD Pharmacy</span>
              <h2>Built for the counter, not the back office.</h2>
              <p>
                Every screen is designed for the pace of a busy pharmacy — fast billing, strict batch control and
                numbers you can trust.
              </p>
            </div>
            <div className="feature-grid">
              {FEATURES.map((feature) => (
                <article className="feature-card" key={feature.title}>
                  <span className="feature-ico">
                    <feature.icon />
                  </span>
                  <h3>{feature.title}</h3>
                  <p>{feature.body}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ---------- Screenshots ---------- */}
        <section id="screenshots" className="section section-soft">
          <div className="container">
            <div className="section-head">
              <span className="eyebrow">Screenshots</span>
              <h2>See it in action.</h2>
              <p>Real screens from the desktop app, filled with a demo shop. Pick any screen below to take a closer look.</p>
            </div>
            <ScreenshotGallery shots={SCREENSHOTS} />
          </div>
        </section>

        {/* ---------- Modules ---------- */}
        <section id="modules" className="section">
          <div className="container">
            <div className="section-head">
              <span className="eyebrow">What&apos;s inside</span>
              <h2>Thirteen modules. One install.</h2>
              <p>No add-ons or subscriptions — every part of the shop is included and works on the same local database.</p>
            </div>
            <div className="module-grid">
              {MODULES.map(([name, text], i) => (
                <div className="module-card" key={name}>
                  <span className="module-num">{String(i + 1).padStart(2, '0')}</span>
                  <div>
                    <h3>{name}</h3>
                    <p>{text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ---------- Download ---------- */}
        <section id="download" className="download">
          <div className="download-glow" aria-hidden="true" />
          <div className="container download-inner">
            <div className="download-copy">
              <span className="eyebrow eyebrow-light">Download</span>
              <h2>Get BD Pharmacy for Windows.</h2>
              <p>
                Install it on the shop computer and start billing the same day. Everything runs locally, so a dropped
                connection never stops a sale.
              </p>
              <ul className="download-points">
                {DOWNLOAD_POINTS.map((point) => (
                  <li key={point}>
                    <CheckIcon /> {point}
                  </li>
                ))}
              </ul>
            </div>

            <div className="download-card">
              <span className="dl-badge">Latest release</span>
              <h3>BD Pharmacy for Windows</h3>
              <p>Download the newest installer from GitHub Releases.</p>
              <a className="btn btn-primary btn-lg btn-block" href={DOWNLOAD_URL} target="_blank" rel="noreferrer">
                <DownloadIcon />
                Download installer
              </a>
              <div className="dl-links">
                <a href={RELEASES_URL} target="_blank" rel="noreferrer">
                  All releases <ArrowRightIcon />
                </a>
                <a href={GITHUB_URL} target="_blank" rel="noreferrer">
                  <GithubIcon /> Project on GitHub
                </a>
              </div>
              <p className="dl-note">
                Downloads are hosted on GitHub Releases. Choose the latest <strong>BD Pharmacy Setup</strong> (.exe) file.
              </p>
            </div>
          </div>
        </section>

        {/* ---------- FAQ ---------- */}
        <section id="faq" className="section section-soft">
          <div className="container faq-wrap">
            <div className="section-head">
              <span className="eyebrow">FAQ</span>
              <h2>Questions, answered.</h2>
            </div>
            <div className="faq-list">
              {FAQS.map((faq) => (
                <details className="faq-item" key={faq.q}>
                  <summary>
                    {faq.q}
                    <span className="faq-plus" aria-hidden="true" />
                  </summary>
                  <p>{faq.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container footer-inner">
          <div className="footer-brand">
            <a className="brand brand-light" href="#top">
              <img className="brand-mark" src="/logo.svg" alt="" width={36} height={36} />
              <span className="brand-name">BD Pharmacy</span>
            </a>
            <p>
              Offline-first pharmacy management for Windows — billing, stock, expiry, staff, finance and backups in one
              desktop app.
            </p>
          </div>
          <div className="footer-col">
            <h4>Product</h4>
            <a href="#features">Features</a>
            <a href="#screenshots">Screenshots</a>
            <a href="#modules">Modules</a>
            <a href="#download">Download</a>
          </div>
          <div className="footer-col">
            <h4>Links</h4>
            <a href={GITHUB_URL} target="_blank" rel="noreferrer">
              GitHub repository
            </a>
            <a href={RELEASES_URL} target="_blank" rel="noreferrer">
              GitHub Releases
            </a>
            <a href="#faq">FAQ</a>
          </div>
        </div>
        <div className="container footer-bottom">
          <span>© {new Date().getFullYear()} BD Pharmacy.</span>
          <span>Built with Electron, React, TypeScript &amp; SQLite.</span>
        </div>
      </footer>
    </div>
  );
}
