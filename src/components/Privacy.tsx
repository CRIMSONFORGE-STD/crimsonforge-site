import type { Dict } from '../i18n/types';

export function Privacy({ t }: { t: Dict }) {
  const { privacy } = t;
  return (
    <section className="section wrap privacy">
      <header>
        <h1>{privacy.title}</h1>
        <p className="updated">{privacy.updated}</p>
      </header>
      {privacy.sections.map((s) => (
        <div className="privacy-block" key={s.title}>
          <h2>{s.title}</h2>
          {s.paragraphs.map((p) => (
            <p key={p}>{p}</p>
          ))}
          {s.list && (
            <ul>
              {s.list.map((li) => (
                <li key={li}>{li}</li>
              ))}
            </ul>
          )}
        </div>
      ))}
    </section>
  );
}
