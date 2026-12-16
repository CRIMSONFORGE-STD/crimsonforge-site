import type { Dict } from '../i18n/types';

export function Studio({ t }: { t: Dict }) {
  const { studio } = t;
  return (
    <section id="studio" className="band band-both">
      <div className="wrap section">
        <div className="studio-inner">
          <div className="studio-copy">
            <h2>
              {studio.titleStart} <span className="accent">{studio.titleAccent}</span>
            </h2>
            <p>{studio.p1}</p>
            <p>{studio.p2}</p>
          </div>
          <div className="pillars">
            {studio.pillars.map((p) => (
              <div className="pillar" key={p.title}>
                <h3>{p.title}</h3>
                <p>{p.text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
