import Reveal from './Reveal.jsx';
import { CONTACT_EMAIL } from '../data/content.js';

export default function Closing({ title, text, cta = 'Start a conversation' }) {
  return (
    <section className="band closing">
      <Reveal className="wrap closing-row">
        <div>
          <h2 className="h2">{title}</h2>
          <p className="lead">{text}</p>
        </div>
        <div className="closing-actions">
          <a href="#contact" className="btn btn-red">{cta} <span aria-hidden="true">→</span></a>
          <a href={`mailto:${CONTACT_EMAIL}`} className="closing-mail">or email {CONTACT_EMAIL}</a>
        </div>
      </Reveal>
    </section>
  );
}
