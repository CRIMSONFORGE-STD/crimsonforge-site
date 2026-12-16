import type { Dict } from '../i18n/types';
import { TEAM_PHOTOS } from '../data/teamPhotos';

export function Team({ t }: { t: Dict }) {
  const { team } = t;
  return (
    <section id="team" className="section section-flush wrap">
      <h2>{team.title}</h2>
      <div className="team-grid">
        {team.members.map((m, i) => {
          const src = TEAM_PHOTOS[i];
          return (
            <div className="member" key={m.photo}>
              <div className="slot">
                {src ? <img src={src} alt={m.name} width={240} height={240} loading="lazy" /> : m.photo}
              </div>
              <h3>{m.name}</h3>
              <span className="role">{m.role}</span>
              <p>{m.bio}</p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
