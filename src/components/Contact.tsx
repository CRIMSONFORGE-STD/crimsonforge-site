import { useState, type FormEvent } from 'react';
import type { Dict, Lang } from '../i18n/types';
import type { Links } from '../routes';
import { CONTACT_EMAIL, SOCIAL_LINKS } from '../data/links';
import { sendContact } from '../lib/contact';
import { ExternalLinkItem } from './ExternalLinkItem';

type Status = 'idle' | 'sending' | 'success' | 'error';

export function Contact({ t, lang, links }: { t: Dict; lang: Lang; links: Links }) {
  const { contact } = t;
  const f = contact.form;
  const [status, setStatus] = useState<Status>('idle');

  const onSubmit = async (ev: FormEvent<HTMLFormElement>) => {
    ev.preventDefault();
    const form = ev.currentTarget;
    const fd = new FormData(form);

    // Campo-isca invisível: só robôs preenchem. Finge sucesso e não envia.
    if (fd.get('company')) {
      setStatus('success');
      return;
    }

    setStatus('sending');
    try {
      await sendContact(
        {
          name: String(fd.get('name') ?? '').trim(),
          email: String(fd.get('email') ?? '').trim(),
          message: String(fd.get('message') ?? '').trim(),
        },
        lang,
      );
      form.reset();
      setStatus('success');
    } catch (err) {
      console.error(err);
      setStatus('error');
    }
  };

  const busy = status === 'sending';

  return (
    <section id="contact" className="band">
      <div className="wrap section">
        <div className="contact-inner">
          <div className="contact-copy">
            <h2>{contact.title}</h2>
            <p>{contact.text}</p>
            <a className="mail" href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
            <h3>{contact.follow}</h3>
            <div className="socials">
              {SOCIAL_LINKS.map((l) => (
                <ExternalLinkItem className="chip chip-lg" link={l} soon={t.soon} key={l.label} />
              ))}
            </div>
          </div>
          <form className="contact-form" onSubmit={onSubmit}>
            <label htmlFor="cf-name">{f.name}</label>
            <input id="cf-name" name="name" type="text" autoComplete="name" required maxLength={100} disabled={busy} />
            <label htmlFor="cf-email">{f.email}</label>
            <input id="cf-email" name="email" type="email" autoComplete="email" required maxLength={150} disabled={busy} />
            <label htmlFor="cf-msg">{f.message}</label>
            <textarea id="cf-msg" name="message" rows={4} required maxLength={3000} disabled={busy} />

            {/* isca anti-robô: escondida de pessoas e de leitores de tela */}
            <div className="hp" aria-hidden="true">
              <label htmlFor="cf-company">Company</label>
              <input id="cf-company" name="company" type="text" tabIndex={-1} autoComplete="off" />
            </div>

            <label className="consent" htmlFor="cf-consent">
              <input id="cf-consent" name="consent" type="checkbox" required disabled={busy} />
              <span>
                {f.consentBefore}
                <a href={links.privacy}>{f.consentLink}</a>
                {f.consentAfter}
              </span>
            </label>

            <button type="submit" disabled={busy}>{busy ? f.sending : f.send}</button>

            <p className={`form-note ${status}`} role="status" aria-live="polite">
              {status === 'success' && f.success}
              {status === 'error' && (
                <>
                  {f.errorBefore}
                  <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
                </>
              )}
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}
