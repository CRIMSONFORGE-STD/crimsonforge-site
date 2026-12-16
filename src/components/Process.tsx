import type { Dict } from '../i18n/types';

export function Process({ t }: { t: Dict }) {
  const { process } = t;
  return (
    <section id="process" className="section wrap">
      <h2>{process.title}</h2>
      <div className="steps">
        {process.steps.map((s, i) => (
          <div className="step" key={s.title}>
            <span className="num">{String(i + 1).padStart(2, '0')}</span>
            <h3>{s.title}</h3>
            <p>{s.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
