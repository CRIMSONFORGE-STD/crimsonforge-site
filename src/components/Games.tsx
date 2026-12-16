import type { Dict } from '../i18n/types';
import { STORE_LINKS } from '../data/links';

export function Games({ t }: { t: Dict }) {
  const { games } = t;
  return (
    <section id="games" className="section wrap">
      <div className="section-head">
        <h2>{games.title}</h2>
        <p className="lead">{games.lead}</p>
      </div>
      <div className="games-grid">
        {games.items.map((g) => (
          <article className="card" key={g.art}>
            <div className="slot">{g.art}</div>
            <div className="card-body">
              <span className="status">{g.status}</span>
              <h3>{g.name}</h3>
              <p>{g.tagline}</p>
              <span className="meta">{g.meta}</span>
              <div className="card-links">
                {STORE_LINKS.map((l) => (
                  <a className="chip" href={l.href} key={l.label}>{l.label}</a>
                ))}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
