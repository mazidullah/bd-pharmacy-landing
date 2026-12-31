import type { ComponentType, SVGProps } from 'react';
import { SiteHeader } from '@/components/site-header';
import { ScreenshotGallery } from '@/components/screenshot-gallery';
import { ContactSection } from '@/components/contact-section';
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
import { DOWNLOAD_URL, GITHUB_URL, RELEASES_URL } from '@/lib/site';
import { getContent, type FeatureIconKey, type Locale } from '@/lib/content';

const FEATURE_ICONS: Record<FeatureIconKey, ComponentType<SVGProps<SVGSVGElement>>> = {
  keyboard: KeyboardIcon,
  calendar: CalendarIcon,
  truck: TruckIcon,
  bell: BellIcon,
  box: BoxIcon,
  users: UsersIcon,
  chart: ChartIcon,
  shield: ShieldIcon,
};

export function LandingPage({ locale }: { locale: Locale }) {
  const content = getContent(locale);
  const { header, hero, features, screenshots, modules, download, faq, footer } = content;

  return (
    <div id="top">
      <SiteHeader content={content} />

      <main>
        {/* ---------- Hero ---------- */}
        <section className="hero">
          <div className="hero-bg" aria-hidden="true" />
          <div className="container">
            <div className="hero-copy">
              <span className="eyebrow-pill">
                <span className="pulse-dot" aria-hidden="true" />
                {hero.pill}
              </span>
              <h1>
                {hero.titleBefore}
                <span className="grad">{hero.titleHighlight}</span>
                {hero.titleAfter}
              </h1>
              <p className="hero-lede">{hero.lede}</p>
              <div className="hero-cta">
                <a className="btn btn-primary btn-lg" href={DOWNLOAD_URL} target="_blank" rel="noreferrer">
                  <WindowsIcon />
                  {hero.download}
                </a>
                <a className="btn btn-ghost btn-lg" href={GITHUB_URL} target="_blank" rel="noreferrer">
                  <GithubIcon />
                  {hero.github}
                </a>
              </div>
              <ul className="hero-meta">
                {hero.meta.map((item) => (
                  <li key={item}>
                    <CheckIcon /> {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="hero-visual">
              <div className="shot-frame hero-frame">
                <div className="shot-bar" aria-hidden="true">
                  <span className="dot dot-red" />
                  <span className="dot dot-amber" />
                  <span className="dot dot-green" />
                  <span className="shot-title">{hero.shotTitle}</span>
                </div>
                <img src="/screenshots/dashboard.png" alt={hero.shotAlt} width={1440} height={900} />
              </div>
              <div className="float-chip chip-a">
                <span className="chip-ico">
                  <CalendarIcon />
                </span>
                <div>
                  <strong>{hero.chipA.title}</strong>
                  <span>{hero.chipA.text}</span>
                </div>
              </div>
              <div className="float-chip chip-b">
                <span className="chip-ico">
                  <LockIcon />
                </span>
                <div>
                  <strong>{hero.chipB.title}</strong>
                  <span>{hero.chipB.text}</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ---------- Stats ---------- */}
        <section className="stats-section" aria-label={content.statsAria}>
          <div className="container">
            <div className="stats">
              {content.stats.map((stat) => (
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
              <span className="eyebrow">{features.eyebrow}</span>
              <h2>{features.title}</h2>
              <p>{features.lede}</p>
            </div>
            <div className="feature-grid">
              {features.items.map((feature) => {
                const Icon = FEATURE_ICONS[feature.icon];
                return (
                  <article className="feature-card" key={feature.title}>
                    <span className="feature-ico">
                      <Icon />
                    </span>
                    <h3>{feature.title}</h3>
                    <p>{feature.body}</p>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* ---------- Screenshots ---------- */}
        <section id="screenshots" className="section section-soft">
          <div className="container">
            <div className="section-head">
              <span className="eyebrow">{screenshots.eyebrow}</span>
              <h2>{screenshots.title}</h2>
              <p>{screenshots.lede}</p>
            </div>
            <ScreenshotGallery shots={screenshots.shots} labels={screenshots} />
          </div>
        </section>

        {/* ---------- Modules ---------- */}
        <section id="modules" className="section">
          <div className="container">
            <div className="section-head">
              <span className="eyebrow">{modules.eyebrow}</span>
              <h2>{modules.title}</h2>
              <p>{modules.lede}</p>
            </div>
            <div className="module-grid">
              {modules.items.map((item, i) => (
                <div className="module-card" key={item.name}>
                  <span className="module-num">{String(i + 1).padStart(2, '0')}</span>
                  <div>
                    <h3>{item.name}</h3>
                    <p>{item.text}</p>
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
              <span className="eyebrow eyebrow-light">{download.eyebrow}</span>
              <h2>{download.title}</h2>
              <p>{download.lede}</p>
              <ul className="download-points">
                {download.points.map((point) => (
                  <li key={point}>
                    <CheckIcon /> {point}
                  </li>
                ))}
              </ul>
            </div>

            <div className="download-card">
              <span className="dl-badge">{download.badge}</span>
              <h3>{download.cardTitle}</h3>
              <p>{download.cardText}</p>
              <a className="btn btn-primary btn-lg btn-block" href={DOWNLOAD_URL} target="_blank" rel="noreferrer">
                <DownloadIcon />
                {download.button}
              </a>
              <div className="dl-links">
                <a href={RELEASES_URL} target="_blank" rel="noreferrer">
                  {download.allReleases} <ArrowRightIcon />
                </a>
                <a href={GITHUB_URL} target="_blank" rel="noreferrer">
                  <GithubIcon /> {download.github}
                </a>
              </div>
              <p className="dl-note">
                {download.noteBefore}
                <strong>{download.noteStrong}</strong>
                {download.noteAfter}
              </p>
            </div>
          </div>
        </section>

        {/* ---------- FAQ ---------- */}
        <section id="faq" className="section section-soft">
          <div className="container faq-wrap">
            <div className="section-head">
              <span className="eyebrow">{faq.eyebrow}</span>
              <h2>{faq.title}</h2>
            </div>
            <div className="faq-list">
              {faq.items.map((item) => (
                <details className="faq-item" key={item.q}>
                  <summary>
                    {item.q}
                    <span className="faq-plus" aria-hidden="true" />
                  </summary>
                  <p>{item.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* ---------- Contact ---------- */}
        <ContactSection content={content} />
      </main>

      <footer className="site-footer">
        <div className="container footer-inner">
          <div className="footer-brand">
            <a className="brand brand-light" href="#top">
              <img className="brand-mark" src="/logo.svg" alt="" width={36} height={36} />
              <span className="brand-name">BD Pharmacy</span>
            </a>
            <p>{footer.brandText}</p>
          </div>
          <div className="footer-col">
            <h4>{footer.product}</h4>
            {footer.productLinks.map((link) => (
              <a key={link.href} href={link.href}>
                {link.label}
              </a>
            ))}
          </div>
          <div className="footer-col">
            <h4>{footer.links}</h4>
            <a href={GITHUB_URL} target="_blank" rel="noreferrer">
              {footer.githubRepo}
            </a>
            <a href={RELEASES_URL} target="_blank" rel="noreferrer">
              {footer.githubReleases}
            </a>
            <a href="#faq">{footer.faq}</a>
            <a href="#contact">{footer.contact}</a>
          </div>
        </div>
        <div className="container footer-bottom">
          <span>{footer.copyright.replace('{year}', String(new Date().getFullYear()))}</span>
          <span>{footer.builtWith}</span>
        </div>
      </footer>
    </div>
  );
}