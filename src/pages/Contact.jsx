import { useState } from 'react';
import { HANDOFF_KEY } from '../components/ChallengeExplorer.jsx';
import { home, CONTACT_EMAIL } from '../data/content.js';

const TOPICS = ['Purchasing for our own locations', 'A distributor or reseller program', 'Not sure yet'];

// Challenges a visitor configured on a solution page, if any.
function readHandoff() {
  try {
    const v = JSON.parse(sessionStorage.getItem(HANDOFF_KEY) || 'null');
    return v && Array.isArray(v.challenges) && v.challenges.length ? v : null;
  } catch { return null; }
}

export default function Contact() {
  const [handoff, setHandoff] = useState(readHandoff);
  const [sent, setSent] = useState(false);
  const [errors, setErrors] = useState({});
  const submit = (e) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const err = {};
    if (!String(f.get('name') || '').trim()) err.name = 'Please enter your name.';
    if (!String(f.get('company') || '').trim()) err.company = 'Please enter your company.';
    if (!/^\S+@\S+\.\S+$/.test(String(f.get('email') || ''))) err.email = 'Please enter a valid email address.';
    setErrors(err);
    if (!Object.keys(err).length) setSent(true);
  };
  return (
    <section className="band hero-plain contact">
      <div className="wrap split">
        <div className="split-head">
          <p className="kicker">Contact Us</p>
          <h1 className="h1">Let’s talk about your business.</h1>
          <p className="lead">Tell us how your business purchases today. We’ll start by understanding your process and the challenges you want to solve.</p>
          <ol className="next-steps">
            <li><strong>We listen.</strong> A conversation about your locations, products and ordering process.</li>
            <li><strong>We review.</strong> Where purchasing takes the most time, and what could be simpler.</li>
            <li><strong>We recommend.</strong> The level of service and program that fits your requirements.</li>
          </ol>
          <div className="direct">
            <p className="footer-h">Prefer email?</p>
            <a href={`mailto:${CONTACT_EMAIL}`} className="direct-mail">{CONTACT_EMAIL}</a>
          </div>
        </div>
        <div className="form-card">
          {sent ? (
            <div className="sent" role="status">
              <h2 className="h3">Thank you.</h2>
              <p>In the live website, this would send your details to the EZ Garage team at {CONTACT_EMAIL}. This prototype does not send or store anything.</p>
              <button className="btn btn-line" onClick={() => setSent(false)}>Back to the form</button>
            </div>
          ) : (
            <form onSubmit={submit} noValidate>
              {handoff && (
                <div className="handoff">
                  <p className="footer-h">Challenges you selected · {handoff.solution}</p>
                  <ul>{handoff.challenges.map((c) => <li key={c}>{c}</li>)}</ul>
                  <button type="button" className="btn-text" onClick={() => { try { sessionStorage.removeItem(HANDOFF_KEY); } catch { /* ignore */ } setHandoff(null); }}>Remove</button>
                </div>
              )}
              <div className="field-row">
                <Field name="name" label="Name" error={errors.name} autoComplete="name" />
                <Field name="company" label="Company" error={errors.company} autoComplete="organization" />
              </div>
              <div className="field-row">
                <Field name="email" label="Email" type="email" error={errors.email} autoComplete="email" />
                <Field name="phone" label="Phone (optional)" type="tel" autoComplete="tel" />
              </div>
              <div className="field-row">
                <label className="field">
                  <span>Type of business</span>
                  <select name="segment" defaultValue="">
                    <option value="" disabled>Select one</option>
                    {home.serve.segments.map((s) => <option key={s.id}>{s.label}</option>)}
                    <option>Other</option>
                  </select>
                </label>
                <label className="field">
                  <span>Number of locations</span>
                  <select name="locations" defaultValue="">
                    <option value="" disabled>Select one</option>
                    <option>1</option><option>2–10</option><option>11–50</option><option>More than 50</option>
                  </select>
                </label>
              </div>
              <fieldset className="field">
                <legend>We’re interested in</legend>
                <div className="radios">
                  {TOPICS.map((t, i) => (
                    <label key={t} className="radio"><input type="radio" name="topic" value={t} defaultChecked={i === 0} /> {t}</label>
                  ))}
                </div>
              </fieldset>
              <label className="field">
                <span>How does purchasing work for you today? (optional)</span>
                <textarea name="message" rows="4" />
              </label>
              <button className="btn btn-red" type="submit">Send <span aria-hidden="true">→</span></button>
              <p className="fine">Prototype form. Nothing is sent or stored.</p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

function Field({ name, label, type = 'text', error, autoComplete }) {
  return (
    <label className={`field ${error ? 'has-error' : ''}`}>
      <span>{label}</span>
      <input name={name} type={type} autoComplete={autoComplete} aria-invalid={!!error} />
      {error && <em className="err">{error}</em>}
    </label>
  );
}
