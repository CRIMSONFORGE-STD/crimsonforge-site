import { useEffect, useState } from 'react';
import type { Dict } from '../i18n/types';
import type { Links } from '../routes';
import logo from '../assets/logo-crimsonforge.jpg';

export function Header({ t, links }: { t: Dict; links: Links }) {
  const { nav } = t;
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  // Esc fecha o menu no celular
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <header className="site-header">
      <a className="brand" href={links.anchor('top')} onClick={close}>
        <img src={logo} alt={t.brandLogoAlt} />
        <span className="brand-name">
          CrimsonForge <span>Interactive</span>
        </span>
      </a>
      <button
        type="button"
        className="menu-toggle"
        aria-expanded={open}
        aria-controls="site-nav"
        aria-label={open ? nav.menuClose : nav.menuOpen}
        onClick={() => setOpen((o) => !o)}
      >
        <span />
        <span />
        <span />
      </button>
      <nav id="site-nav" className={open ? 'site-nav open' : 'site-nav'} aria-label={nav.ariaLabel}>
        <a href={links.anchor('games')} onClick={close}>{nav.games}</a>
        <a href={links.anchor('studio')} onClick={close}>{nav.studio}</a>
        <a href={links.anchor('process')} onClick={close}>{nav.process}</a>
        <a href={links.anchor('team')} onClick={close}>{nav.team}</a>
        <a className="nav-cta" href={links.anchor('contact')} onClick={close}>{nav.cta}</a>
        <a className="lang" href={links.other} hrefLang={nav.switchLang} lang={nav.switchLang} aria-label={nav.switchAria}>
          {nav.switchText}
        </a>
      </nav>
    </header>
  );
}
