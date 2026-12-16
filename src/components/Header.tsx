import { useEffect, useState } from 'react';
import type { Dict } from '../i18n/types';
import logo from '../assets/logo-crimsonforge.jpg';

export function Header({ t }: { t: Dict }) {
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
      <a className="brand" href="#top" onClick={close}>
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
        <a href="#games" onClick={close}>{nav.games}</a>
        <a href="#studio" onClick={close}>{nav.studio}</a>
        <a href="#process" onClick={close}>{nav.process}</a>
        <a href="#team" onClick={close}>{nav.team}</a>
        <a className="nav-cta" href="#contact" onClick={close}>{nav.cta}</a>
        <a className="lang" href={nav.switchHref} hrefLang={nav.switchLang} lang={nav.switchLang} aria-label={nav.switchAria}>
          {nav.switchText}
        </a>
      </nav>
    </header>
  );
}
