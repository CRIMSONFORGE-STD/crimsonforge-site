import type { Dict } from '../i18n/types';
import logo from '../assets/logo-crimsonforge.jpg';
import { ForgeCanvas } from './ForgeCanvas';

export function Hero({ t }: { t: Dict }) {
  const { hero } = t;
  return (
    <div className="hero">
      <ForgeCanvas />
      <section id="top" className="hero-inner wrap">
        <div className="hero-copy">
          <h1>
            {hero.titleStart} <span className="accent">{hero.titleAccent}</span>
          </h1>
          <p>{hero.text}</p>
          <div className="hero-actions">
            <a className="btn btn-primary" href="#games">{hero.seeGames}</a>
            <a className="btn btn-outline" href="#contact">{hero.contact}</a>
          </div>
        </div>
        <div className="hero-art">
          <img src={logo} alt={hero.logoAlt} />
        </div>
      </section>
    </div>
  );
}
