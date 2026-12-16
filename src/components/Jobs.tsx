import type { Dict } from '../i18n/types';
import { CONTACT_EMAIL } from '../data/links';

export function Jobs({ t }: { t: Dict }) {
  const { jobs } = t;
  return (
    <section id="jobs" className="section section-flush wrap">
      <div className="jobs-box">
        <div className="jobs-copy">
          <h2>{jobs.title}</h2>
          <p>{jobs.text}</p>
          <a className="mail" href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
        </div>
        <a className="btn btn-primary" href="#contact">{jobs.cta}</a>
      </div>
    </section>
  );
}
