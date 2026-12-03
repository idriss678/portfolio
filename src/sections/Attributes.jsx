// ─────────────────────────────────────────────────────────────
//  src/sections/Attributes.jsx
//  Player attributes, laid out like a game's stats screen.
// ─────────────────────────────────────────────────────────────
import { ATTRIBUTES, TOOLS, LANGUAGES, OFF_PITCH } from '../data/profile.js';
import { tierOf } from '../components/Modal.jsx';

export default function Attributes() {
  return (
    <section className="section" id="attributs">
      <div className="section-head">
        <h2 className="section-title">Attributs</h2>
        <p className="section-lead">
          Mon auto-évaluation, sur la même échelle que les cartes. Vert au-dessus de 80, ambre en dessous.
        </p>
      </div>

      <div className="attrs">
        <ul className="attr-list">
          {ATTRIBUTES.map((a) => (
            <li key={a.short} className="attr">
              <span className={`attr-num ${tierOf(a.value)}`}>{a.value}</span>
              <span className="attr-name">{a.name}</span>
              <span className="bar"><span style={{ width: `${a.value}%` }} /></span>
            </li>
          ))}
        </ul>

        <div className="attr-side">
          <div className="panel">
            <h3 className="panel-title">Équipement</h3>
            {TOOLS.map((g) => (
              <div key={g.group} className="tool-group">
                <h4>{g.group}</h4>
                <ul className="chips">{g.items.map((t) => <li key={t}>{t}</li>)}</ul>
              </div>
            ))}
          </div>
          <div className="panel">
            <h3 className="panel-title">Langues</h3>
            <ul className="plain-list">
              {LANGUAGES.map((l) => (
                <li key={l.name}><b>{l.name}</b> <span>{l.level}</span></li>
              ))}
            </ul>
          </div>
          <div className="panel">
            <h3 className="panel-title">Hors terrain</h3>
            <ul className="plain-list">{OFF_PITCH.map((o) => <li key={o}>{o}</li>)}</ul>
          </div>
        </div>
      </div>
    </section>
  );
}
