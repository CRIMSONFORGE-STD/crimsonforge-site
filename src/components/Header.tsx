import type { Dict } from '../i18n/types';
import logo from '../assets/logo-crimsonforge.jpg';

export function Header({ t }: { t: Dict }) {
  const { nav } = t;
  return (
    <header className="site-header">
      <a className="brand" href="#top">
        <img src={logo} alt={t.brandLogoAlt} />
        <span className="brand-name">
          CrimsonForge <span>Interactive</span>
        </span>
      </a>
      <nav className="site-nav" aria-label={nav.ariaLabel}>
        <a href="#games">{nav.games}</a>
        <a href="#studio">{nav.studio}</a>
        <a href="#process">{nav.process}</a>
        <a href="#team">{nav.team}</a>
        <a className="nav-cta" href="#contact">{nav.cta}</a>
        <a className="lang" href={nav.switchHref} hrefLang={nav.switchLang} lang={nav.switchLang} aria-label={nav.switchAria}>
          {nav.switchText}
        </a>
      </nav>
    </header>
  );
}
