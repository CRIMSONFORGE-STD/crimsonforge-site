import type { Dict } from '../i18n/types';
import logo from '../assets/logo-crimsonforge.jpg';
import { SOCIAL_LINKS } from '../data/links';

export function Footer({ t }: { t: Dict }) {
  const { footer } = t;
  return (
    <footer className="site-footer">
      <div className="foot-brand">
        <img src={logo} alt="" />
        <span>{footer.rights}</span>
      </div>
      <div className="foot-links">
        <a href="#games">{footer.games}</a>
        <a href="#studio">{footer.studio}</a>
        <a href="#jobs">{footer.jobs}</a>
        <a href="#contact">{footer.contact}</a>
      </div>
      <div className="foot-social">
        {SOCIAL_LINKS.map((l) => (
          <a href={l.href} key={l.label}>{l.label}</a>
        ))}
      </div>
    </footer>
  );
}
