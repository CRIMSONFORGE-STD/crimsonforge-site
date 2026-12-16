import { useState, type FormEvent } from 'react';
import type { Dict } from '../i18n/types';
import { SOCIAL_LINKS } from '../data/links';

export function Contact({ t }: { t: Dict }) {
  const { contact } = t;
  const [note, setNote] = useState('');

  // Ainda não há serviço de envio: só avisa. Troque este handler quando houver um.
  const onSubmit = (ev: FormEvent<HTMLFormElement>) => {
    ev.preventDefault();
    setNote(contact.form.pending);
  };

  return (
    <section id="contact" className="band">
      <div className="wrap section">
        <div className="contact-inner">
          <div className="contact-copy">
            <h2>{contact.title}</h2>
            <p>{contact.text}</p>
            <p className="mail">{contact.email}</p>
            <h3>{contact.follow}</h3>
            <div className="socials">
              {SOCIAL_LINKS.map((l) => (
                <a className="chip chip-lg" href={l.href} key={l.label}>{l.label}</a>
              ))}
            </div>
          </div>
          <form className="contact-form" onSubmit={onSubmit}>
            <label htmlFor="cf-name">{contact.form.name}</label>
            <input id="cf-name" name="name" type="text" autoComplete="name" />
            <label htmlFor="cf-email">{contact.form.email}</label>
            <input id="cf-email" name="email" type="email" autoComplete="email" />
            <label htmlFor="cf-msg">{contact.form.message}</label>
            <textarea id="cf-msg" name="message" rows={4} />
            <button type="submit">{contact.form.send}</button>
            <p className="form-note" role="status" aria-live="polite">{note}</p>
          </form>
        </div>
      </div>
    </section>
  );
}
