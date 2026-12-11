import { about as A } from '../data/about.js';
import Reveal from '../components/Reveal.jsx';
import poweredBlack from '../assets/ez-garage-powered-by-isn-black.png';
import robot from '../assets/isn-locus-robot.jpg';
import screenshot from '../assets/ez-garage-platform-screenshot.webp';

function Hero() {
  return (
    <section className="hero band home-hero about-hero">
      <div className="wrap">
        <p className="eyebrow">About Us</p>
        <h1 className="h1 about-h1">
          {A.heroTitle.split('. ').map((t, i, arr) => (
            <span key={t}>{i < arr.length - 1 ? `${t}.` : t}</span>
          ))}
        </h1>
        <p className="lead about-lead">{A.heroLead}</p>
      </div>
    </section>
  );
}

function Experience() {
  const e = A.experience;
  return (
    <section className="band" aria-labelledby="exp-h">
      <div className="wrap split">
        <Reveal className="split-head">
          <p className="eyebrow">Integrated Supply Network</p>
          <h2 id="exp-h" className="h2">{e.title}</h2>
        </Reveal>
        <Reveal className="split-body prose">
          {e.paragraphs.map((p) => <p key={p}>{p}</p>)}
          <a href={e.link.href} target="_blank" rel="noreferrer" className="text-link">{e.link.label} <span aria-hidden="true">→</span></a>
        </Reveal>
      </div>
    </section>
  );
}

const STEP_ICONS = {
  pick: (
    <svg viewBox="0 0 32 32" aria-hidden="true"><path d="M5 27V6h22v21M5 13h22M5 20h22M11 9.5h4M17 16.5h4M11 23.5h4" /></svg>
  ),
  pack: (
    <svg viewBox="0 0 32 32" aria-hidden="true"><path d="M4 10l12-5 12 5v13l-12 5-12-5zM4 10l12 5 12-5M16 15v13" /></svg>
  ),
  ship: (
    <svg viewBox="0 0 32 32" aria-hidden="true"><path d="M3 8h16v14H3zM19 13h6l4 5v4h-10M8 25.5a2.5 2.5 0 1 0 0-.01M23 25.5a2.5 2.5 0 1 0 0-.01" /></svg>
  ),
};

function Infrastructure() {
  const n = A.infrastructure;
  return (
    <section className="band band-gray infra" aria-labelledby="infra-h">
      <div className="wrap infra-grid">
        <Reveal as="figure" className="infra-photo">
          <img src={robot} alt="ISN-branded Locus robot in an ISN distribution facility" width="900" height="1384" loading="lazy" />
          <figcaption>{n.photoCaption}</figcaption>
        </Reveal>
        <div className="infra-copy">
          <Reveal>
            <p className="eyebrow">Distribution and technology</p>
            <h2 id="infra-h" className="h2">{n.title}</h2>
            <div className="prose">{n.paragraphs.map((t) => <p key={t}>{t}</p>)}</div>
          </Reveal>
        </div>
      </div>
      <div className="wrap">
        <ol className="pps" aria-label="Pick, pack and ship">
          {n.steps.map((st, i) => (
            <Reveal as="li" key={st.id} delay={i * 120}>
              <span className="pps-icon">{STEP_ICONS[st.id]}</span>
              <p className="pps-label">{st.label}</p>
              <h3 className="pps-title">{st.title}</h3>
              <p className="pps-body">{st.body}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Story() {
  const s = A.story;
  return (
    <section className="band" aria-labelledby="story-h">
      <div className="wrap">
        <div className="story-top">
          <Reveal className="story-head">
            <p className="eyebrow">Our story</p>
            <h2 id="story-h" className="h2">{s.title}</h2>
            <p className="lead">{s.lead}</p>
            <p className="story-close">{s.close}</p>
          </Reveal>
          <Reveal as="figure" className="story-shot" delay={120}>
            <img src={screenshot} alt="Earlier EZ Garage purchasing platform home page with search, Store Order and Rush Order buttons, category navigation and featured products" width="1488" height="1147" loading="lazy" />
            <figcaption>{s.screenshotCaption}</figcaption>
          </Reveal>
        </div>
        <ol className="evolution">
          {s.steps.map((st, i) => (
            <Reveal as="li" key={st.title} delay={i * 110} className={st.mark ? 'has-mark' : ''}>
              <span className="ev-dot" aria-hidden="true" />
              <p className="ev-mark">{st.mark || ' '}</p>
              <h3 className="ev-title">{st.title}</h3>
              <p className="ev-body">{st.body}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}

function People() {
  const p = A.people;
  return (
    <section className="band people-band" aria-labelledby="people-h">
      <div className="wrap split">
        <Reveal className="split-head">
          <p className="eyebrow">Our people</p>
          <h2 id="people-h" className="h2">{p.title}</h2>
        </Reveal>
        <div className="split-body">
          <Reveal className="prose">
            {p.paragraphs.map((t) => <p key={t}>{t}</p>)}
          </Reveal>
          <Reveal className="impact">
            <p className="stats-label">{p.impactLabel}</p>
            <ul>
              {p.impact.map((t) => <li key={t}>{t}</li>)}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

// Each perspective is one row: photograph on the left, quote on the right.
// A second leader can be added to A.leaders without layout changes.
function Leadership() {
  return (
    <section className="band band-soft leadership-band" aria-labelledby="lead-h">
      <div className="wrap">
        <Reveal as="h2" id="lead-h" className="leadership-h">{A.leadershipTitle}</Reveal>
        <div className="leaders">
          {A.leaders.map((l) => (
            <Reveal as="figure" key={l.id} className={`leader ${l.photo ? 'has-photo' : ''}`}>
              {l.photo && (
                <img src={l.photo} alt={l.name} className="leader-photo"
                  width={l.photoSize?.[0]} height={l.photoSize?.[1]} loading="lazy" />
              )}
              <div className="leader-text">
                <blockquote><p>“{l.quote}”</p></blockquote>
                <figcaption>
                  <strong>{l.name}</strong>
                  <span>{l.role}</span>
                  {l.org && <span>{l.org}</span>}
                </figcaption>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Name() {
  const n = A.name;
  return (
    <section className="band band-gray name-band" aria-labelledby="name-h">
      <Reveal className="wrap name-inner">
        <span className="platform-logo-frame name-mark">
          <img src={poweredBlack} alt="EZ Garage, powered by ISN" width="1500" height="1500" />
        </span>
        <h2 id="name-h" className="h2">{n.title}</h2>
        {n.paragraphs.map((t) => <p key={t}>{t}</p>)}
        <a href="#platform" className="text-link">Explore the Platform <span aria-hidden="true">→</span></a>
      </Reveal>
    </section>
  );
}

function Portfolio() {
  const p = A.portfolio;
  return (
    <section className="band portfolio" aria-labelledby="pf-h">
      <Reveal className="wrap portfolio-inner">
        <p className="eyebrow">iLink26</p>
        <h2 id="pf-h" className="h2">{p.title}</h2>
        {p.paragraphs.map((t) => <p key={t}>{t}</p>)}
        {p.graphic && (
          <img src={p.graphic} alt="iLink26 portfolio companies: National Oak Distributors, Integrated Supply Network, Automotive Systems Warehouse and MEDCO" className="portfolio-graphic" />
        )}
        <p className="portfolio-links">
          {p.links.map((l) => (
            <a key={l.href} href={l.href} target="_blank" rel="noreferrer">{l.label} <span aria-hidden="true">↗</span></a>
          ))}
        </p>
      </Reveal>
    </section>
  );
}

function Commitment() {
  const c = A.closing;
  return (
    <section className="band closing" aria-labelledby="cm-h">
      <Reveal className="wrap closing-row">
        <div>
          <h2 id="cm-h" className="h2">{c.title}</h2>
          {c.paragraphs.map((t) => <p key={t} className="lead">{t}</p>)}
        </div>
        <a href="#contact" className="btn btn-red">{c.cta} <span aria-hidden="true">→</span></a>
      </Reveal>
    </section>
  );
}

export default function About() {
  return (
    <div className="about refined">
      <Hero />
      <Experience />
      <Infrastructure />
      <Story />
      <People />
      <Leadership />
      <Name />
      <Portfolio />
      <Commitment />
    </div>
  );
}
