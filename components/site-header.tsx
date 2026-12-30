import { GithubIcon, GlobeIcon, WindowsIcon } from './icons';
import { DOWNLOAD_URL, GITHUB_URL } from '@/lib/site';
import type { SiteContent } from '@/lib/content';

export function SiteHeader({ content }: { content: SiteContent }) {
  const { header } = content;

  return (
    <header className="site-header">
      <div className="container header-inner">
        <a className="brand" href="#top" aria-label={header.homeAria}>
          <img className="brand-mark" src="/logo.svg" alt="" width={36} height={36} />
          <span className="brand-name">
            BD Pharmacy
            <span className="brand-sub">{header.brandSub}</span>
          </span>
        </a>

        <nav className="nav-links" aria-label={header.navAria}>
          {header.nav.map((item) => (
            <a key={item.href} href={item.href}>
              {item.label}
            </a>
          ))}
        </nav>

        <div className="header-actions">
          <a className="lang-switch" href={content.switchHref} hrefLang={content.locale === 'en' ? 'bn' : 'en'} aria-label={content.switchAria} title={content.switchAria}>
            <GlobeIcon />
            <span>{content.switchLabel}</span>
          </a>
          <a
            className="icon-btn"
            href={GITHUB_URL}
            target="_blank"
            rel="noreferrer"
            aria-label={header.githubAria}
            title={header.githubTitle}
          >
            <GithubIcon />
          </a>
          <a className="btn btn-primary btn-sm" href={DOWNLOAD_URL} target="_blank" rel="noreferrer">
            <WindowsIcon />
            <span>{header.download}</span>
          </a>
        </div>
      </div>
    </header>
  );
}