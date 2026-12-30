import { GithubIcon, WindowsIcon } from './icons';
import { DOWNLOAD_URL, GITHUB_URL } from '@/lib/site';

const NAV = [
  { href: '#features', label: 'Features' },
  { href: '#screenshots', label: 'Screenshots' },
  { href: '#modules', label: 'Modules' },
  { href: '#download', label: 'Download' },
  { href: '#faq', label: 'FAQ' },
];

export function SiteHeader() {
  return (
    <header className="site-header">
      <div className="container header-inner">
        <a className="brand" href="#top" aria-label="BD Pharmacy home">
          <img className="brand-mark" src="/logo.svg" alt="" width={36} height={36} />
          <span className="brand-name">
            BD Pharmacy
            <span className="brand-sub">Pharmacy management</span>
          </span>
        </a>

        <nav className="nav-links" aria-label="Primary">
          {NAV.map((item) => (
            <a key={item.href} href={item.href}>
              {item.label}
            </a>
          ))}
        </nav>

        <div className="header-actions">
          <a
            className="icon-btn"
            href={GITHUB_URL}
            target="_blank"
            rel="noreferrer"
            aria-label="BD Pharmacy on GitHub"
            title="View on GitHub"
          >
            <GithubIcon />
          </a>
          <a className="btn btn-primary btn-sm" href={DOWNLOAD_URL} target="_blank" rel="noreferrer">
            <WindowsIcon />
            <span>Download</span>
          </a>
        </div>
      </div>
    </header>
  );
}
