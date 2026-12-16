import type { Dict } from '../i18n/types';

export function Team({ t }: { t: Dict }) {
  const { team } = t;
  return (
    <section id="team" className="section section-flush wrap">
      <h2>{team.title}</h2>
      <div className="team-grid">
        {team.members.map((m) => (
          <div className="member" key={m.photo}>
            <div className="slot">{m.photo}</div>
            <h3>{m.name}</h3>
            <span className="role">{m.role}</span>
            <p>{m.bio}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
