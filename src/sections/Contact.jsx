// ─────────────────────────────────────────────────────────────
//  src/sections/Contact.jsx
//  Closing block in the kit colour: how to reach Idriss, CV,
//  and a short form sent through Formspree.
// ─────────────────────────────────────────────────────────────
import { useState } from 'react';
import { CV_PDF, EMAIL, GITHUB, LINKEDIN } from '../data/profile.js';

const FORM_URL = 'https://formspree.io/f/xkoazzvn';

export default function Contact({ onToast }) {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [sending, setSending] = useState(false);

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const send = async (e) => {
    e.preventDefault();
    setSending(true);
    try {
      const res = await fetch(FORM_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error(String(res.status));
      onToast('Message envoyé. Idriss te répond par email.');
      setForm({ name: '', email: '', message: '' });
    } catch {
      onToast(`Envoi impossible. Écris directement à ${EMAIL}.`);
    } finally {
      setSending(false);
    }
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      onToast('Adresse email copiée.');
    } catch {
      onToast(`Copie impossible. L'adresse : ${EMAIL}`);
    }
  };

  return (
    <section className="contact" id="contact">
      <div className="contact-inner">
        <div className="contact-text">
          <h2 className="contact-title">Recruter Idriss</h2>
          <p className="contact-lead">
            Stage de 4 à 6 mois dès mai 2027, en France ou à Montréal / Québec, puis une alternance
            d'un an. Admissible au permis Stage coop international (Canada).
          </p>
          <div className="contact-mail-row">
            <a className="contact-mail" href={`mailto:${EMAIL}`}>{EMAIL}</a>
            <button type="button" className="copy-btn" onClick={copyEmail}>Copier</button>
          </div>
          <div className="hero-actions">
            <a className="btn btn-white" href={CV_PDF} download="CV_Idriss_Abdellaoui.pdf">Télécharger le CV</a>
            <a className="btn btn-ghost" href={LINKEDIN} target="_blank" rel="noreferrer">LinkedIn</a>
            <a className="btn btn-ghost" href={GITHUB} target="_blank" rel="noreferrer">GitHub</a>
          </div>
        </div>

        <form className="contact-form" onSubmit={send}>
          <label>
            Nom
            <input required value={form.name} onChange={set('name')} autoComplete="name" />
          </label>
          <label>
            Email
            <input required type="email" value={form.email} onChange={set('email')} autoComplete="email" />
          </label>
          <label>
            Message
            <textarea rows={4} value={form.message} onChange={set('message')} placeholder="Ton offre de stage, d'alternance, ou une question." />
          </label>
          <button className="btn btn-kit" type="submit" disabled={sending}>
            {sending ? 'Envoi…' : 'Envoyer le message'}
          </button>
        </form>
      </div>

      <footer className="footer">
        <span>Idriss Abdellaoui, 2026. Design et code maison, inspirés des jeux de foot.</span>
        <a href="#top">Retour en haut</a>
      </footer>
    </section>
  );
}
