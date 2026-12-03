// ─────────────────────────────────────────────────────────────
//  src/sections/Contact.jsx
//  Closing block in the kit colour: how to reach Idriss, CV,
//  and a short form sent through Formspree.
// ─────────────────────────────────────────────────────────────
import { useState } from 'react';
import { CV_PDF, EMAIL, GITHUB, LINKEDIN } from '../data/profile.js';

const FORM_URL = 'https://formspree.io/f/xkoazzvn';

// "Transfer offer": the recruiter picks the deal terms in one click
// each, and they are sent with the message. Choices match the CV only.
const OFFER = [
  { key: 'contrat', label: 'Contrat', options: ['Stage', 'Alternance'] },
  { key: 'lieu', label: 'Lieu', options: ['France', 'Montréal / Québec'] },
  { key: 'duree', label: 'Durée', options: ['4 mois', '6 mois', '1 an'] },
];
const NO_OFFER = { contrat: 'Stage', lieu: 'France', duree: '6 mois' };

export default function Contact({ onToast }) {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [offer, setOffer] = useState(NO_OFFER);
  const [sending, setSending] = useState(false);

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const send = async (e) => {
    e.preventDefault();
    setSending(true);
    try {
      const res = await fetch(FORM_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ ...form, ...offer }),
      });
      if (!res.ok) throw new Error(String(res.status));
      onToast('Message envoyé. Idriss te répond par email.');
      setForm({ name: '', email: '', message: '' });
      setOffer(NO_OFFER);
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
          <div className="offer">
            <p className="offer-title">
              Offre de transfert
              <span>{offer.contrat} · {offer.duree} · {offer.lieu}</span>
            </p>
            {OFFER.map((g) => (
              <fieldset key={g.key} className="offer-group">
                <legend>{g.label}</legend>
                {g.options.map((o) => (
                  <label key={o} className="offer-opt">
                    <input
                      type="radio"
                      name={g.key}
                      checked={offer[g.key] === o}
                      onChange={() => setOffer((f) => ({ ...f, [g.key]: o }))}
                    />
                    <span>{o}</span>
                  </label>
                ))}
              </fieldset>
            ))}
          </div>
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
            {sending ? 'Envoi…' : "Envoyer l'offre"}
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
