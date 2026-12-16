import type { Dict } from '../i18n/types';
import type { Links } from '../routes';
import logo from '../assets/logo-crimsonforge.jpg';
import { SOCIAL_LINKS } from '../data/links';

export function Footer({ t, links }: { t: Dict; links: Links }) {
  const { footer } = t;
  return (
    <footer className="site-footer">
      <div className="foot-brand">
        <img src={logo} alt="" />
        <span>{footer.rights}</span>
      </div>
      <div className="foot-links">
        <a href={links.anchor('games')}>{footer.games}</a>
        <a href={links.anchor('studio')}>{footer.studio}</a>
        <a href={links.anchor('jobs')}>{footer.jobs}</a>
        <a href={links.anchor('contact')}>{footer.contact}</a>
        <a href={links.privacy}>{footer.privacy}</a>
      </div>
      <div className="foot-social">
        {SOCIAL_LINKS.map((l) => (
          <a href={l.href} key={l.label}>{l.label}</a>
        ))}
      </div>
    </footer>
  );
}
