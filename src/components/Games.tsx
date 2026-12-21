import type { Dict } from '../i18n/types';
import { GAME_COVERS } from '../data/gameCovers';

export function Games({ t }: { t: Dict }) {
  const { games } = t;
  return (
    <section id="games" className="section wrap">
      <div className="section-head">
        <h2>{games.title}</h2>
        <p className="lead">{games.lead}</p>
      </div>
      <div className="games-grid">
        {games.items.map((g, i) => {
          const cover = GAME_COVERS[i];
          return (
            <article className="card" key={g.name}>
              <div className="slot">
                {cover ? <img src={cover} alt={g.artAlt ?? g.name} width={1280} height={800} loading="lazy" /> : g.art}
              </div>
              <div className="card-body">
                <span className="status">{g.status}</span>
                <h3>{g.name}</h3>
                <p>{g.tagline}</p>
                <span className="meta">{g.meta}</span>
                {g.links.length > 0 && (
                  <div className="card-links">
                    {g.links.map((l) => (
                      <a className="chip" href={l.href} key={l.label}>{l.label}</a>
                    ))}
                  </div>
                )}
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
