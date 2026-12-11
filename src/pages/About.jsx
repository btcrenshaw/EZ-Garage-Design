import { about as A } from '../data/about.js';
import Reveal from '../components/Reveal.jsx';
import poweredBlack from '../assets/ez-garage-powered-by-isn-black.png';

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
        </Reveal>
      </div>
      <div className="wrap">
        <Reveal className="stats" aria-labelledby="stats-h">
          <p id="stats-h" className="stats-label">{e.statsLabel}</p>
          <dl className="stats-row">
            {e.stats.map((s) => (
              <div key={s.label}>
                <dd>{s.value}</dd>
                <dt>{s.label}</dt>
              </div>
            ))}
          </dl>
          <div className="stats-foot">
            <span>{e.statsNote}</span>
            <a href={e.link.href} target="_blank" rel="noreferrer" className="text-link">{e.link.label} <span aria-hidden="true">→</span></a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Story() {
  const s = A.story;
  return (
    <section className="band band-soft" aria-labelledby="story-h">
      <div className="wrap">
        <Reveal className="section-head">
          <p className="eyebrow">Our story</p>
          <h2 id="story-h" className="h2">{s.title}</h2>
          <p className="lead">{s.lead}</p>
        </Reveal>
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
        <Reveal as="p" className="story-close">{s.close}</Reveal>
      </div>
    </section>
  );
}

function People() {
  const p = A.people;
  return (
    <section className="band" aria-labelledby="people-h">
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
      <Leadership />
    </section>
  );
}

function Leadership() {
  return (
    <div className="wrap leadership" aria-labelledby="lead-h">
      <Reveal as="h2" id="lead-h" className="leadership-h">{A.leadershipTitle}</Reveal>
      <div className={`leaders count-${A.leaders.length}`}>
        {A.leaders.map((l) => (
          <Reveal as="figure" key={l.id} className={`leader ${l.photo ? 'has-photo' : ''}`}>
            {l.photo && <img src={l.photo} alt={l.name} className="leader-photo" />}
            <div>
              <blockquote><p>{l.quote}</p></blockquote>
              <figcaption>
                <strong>{l.name}</strong>
                <span>{l.role}</span>
              </figcaption>
            </div>
          </Reveal>
        ))}
      </div>
    </div>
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
      <Story />
      <People />
      <Name />
      <Portfolio />
      <Commitment />
    </div>
  );
}
