import { useState } from 'react';
import { home } from '../data/content.js';
import HeroNetwork from '../components/HeroNetwork.jsx';
import Reveal from '../components/Reveal.jsx';
import Closing from '../components/Closing.jsx';
import { arrowNav } from '../components/Tabs.js';

function Hero() {
  return (
    <section className="hero band">
      <div className="wrap hero-grid">
        <div className="hero-copy">
          <p className="kicker">An ISN purchasing and supply chain solution</p>
          <h1 className="h1">Purchasing Simplified.</h1>
          <p className="lead">{home.intro}</p>
          <p className="body-muted">{home.introSupport}</p>
          <div className="actions">
            <a href="#contact" className="btn btn-red">Discuss your business <span aria-hidden="true">→</span></a>
            <a href="#platform" className="btn btn-line">Explore the platform</a>
          </div>
        </div>
        <HeroNetwork />
      </div>
    </section>
  );
}

function Why() {
  const w = home.why;
  return (
    <section className="band" aria-labelledby="why-h">
      <div className="wrap split">
        <Reveal className="split-head">
          <p className="eyebrow">Why EZ Garage exists</p>
          <h2 id="why-h" className="h2">{w.title}</h2>
        </Reveal>
        <div className="split-body">
          <Reveal as="p" className="lead">{w.lead}</Reveal>
          <dl className="rule-list">
            {w.points.map((p, i) => (
              <Reveal key={p.k} className="rule-row" delay={i * 80}>
                <dt>{p.k}</dt>
                <dd>{p.v}</dd>
              </Reveal>
            ))}
          </dl>
          <Reveal as="p" className="statement">{w.close}</Reveal>
        </div>
      </div>
    </section>
  );
}

function Provide() {
  const p = home.provide;
  const [sel, setSel] = useState(null);
  const active = p.components.find((c) => c.id === sel);
  // Three overlapping circles: each component on its own, all three together.
  const circles = [
    { id: 'platform', cx: 170, cy: 150, lx: 120, ly: 120 },
    { id: 'sourcing', cx: 290, cy: 150, lx: 340, ly: 120 },
    { id: 'support', cx: 230, cy: 250, lx: 230, ly: 318 },
  ];
  const labels = {
    platform: ['Digital', 'purchasing', 'platform'],
    sourcing: ['Product', 'sourcing and', 'distribution'],
    support: ['Customer support', 'and program', 'management'],
  };
  return (
    <section className="band band-gray" aria-labelledby="provide-h">
      <div className="wrap">
        <Reveal className="section-head">
          <p className="eyebrow">What we provide</p>
          <h2 id="provide-h" className="h2">{p.title}</h2>
          <p className="lead">{p.lead}</p>
        </Reveal>
        <div className="provide-grid">
          <Reveal className="venn-wrap">
            <svg viewBox="0 0 460 400" className={`venn ${sel ? 'has-sel' : ''}`} role="group" aria-label="Three connected components">
              {circles.map((c) => (
                <circle key={c.id} cx={c.cx} cy={c.cy} r="112"
                  className={`venn-c ${sel === c.id ? 'is-sel' : ''}`} />
              ))}
              {circles.map((c) => (
                <g key={`t${c.id}`} className={`venn-t ${sel === c.id ? 'is-sel' : ''}`}>
                  {labels[c.id].map((line, i) => (
                    <text key={i} x={c.lx} y={c.ly + i * 18} textAnchor="middle">{line}</text>
                  ))}
                </g>
              ))}
              <g className="venn-core">
                <text x="230" y="186" textAnchor="middle">One</text>
                <text x="230" y="204" textAnchor="middle">solution</text>
              </g>
              {circles.map((c) => (
                <circle key={`h${c.id}`} cx={c.cx} cy={c.cy} r="112" className="venn-hit"
                  tabIndex={0} role="button" aria-pressed={sel === c.id}
                  aria-label={p.components.find((x) => x.id === c.id).title}
                  onClick={() => setSel(sel === c.id ? null : c.id)}
                  onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setSel(sel === c.id ? null : c.id); } }} />
              ))}
            </svg>
          </Reveal>
          <div className="provide-list">
            {p.components.map((c) => (
              <button key={c.id} className={`provide-item ${sel === c.id ? 'is-sel' : ''}`}
                aria-pressed={sel === c.id} onClick={() => setSel(sel === c.id ? null : c.id)}>
                <span className="pi-title">{c.title}</span>
                <span className="pi-short">{c.short}</span>
              </button>
            ))}
            <div className="provide-detail" aria-live="polite">
              {active ? (
                <>
                  <p>{active.body}</p>
                  <p className="connects"><strong>How it connects:</strong> {active.links}</p>
                </>
              ) : (
                <p className="muted">Select a component to see what it does and how it connects to the other two.</p>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Serve() {
  const s = home.serve;
  const [seg, setSeg] = useState(s.segments[0].id);
  const [model, setModel] = useState('own');
  const active = s.segments.find((x) => x.id === seg);
  const ids = s.segments.map((x) => x.id);
  return (
    <section className="band" aria-labelledby="serve-h">
      <div className="wrap">
        <Reveal className="section-head">
          <p className="eyebrow">Who we serve</p>
          <h2 id="serve-h" className="h2">{s.title}</h2>
          <p className="lead">{s.lead}</p>
        </Reveal>
        <Reveal className="selector">
          <div className="selector-list" role="tablist" aria-orientation="vertical" aria-label="Customer segments">
            {s.segments.map((x) => (
              <button key={x.id} id={`tab-${x.id}`} role="tab" aria-selected={seg === x.id}
                tabIndex={seg === x.id ? 0 : -1} className="sel-tab"
                onClick={() => setSeg(x.id)} onKeyDown={(e) => arrowNav(e, ids, seg, setSeg)}>
                {x.label}
              </button>
            ))}
          </div>
          <div className="selector-panel" role="tabpanel" aria-labelledby={`tab-${seg}`} key={seg}>
            <p className="panel-kicker">{active.label}</p>
            <h3 className="h3">{active.headline}</h3>
            <p>{active.body}</p>
            {active.link && (
              <a href={`#${active.link}`} className="text-link">See the Auto & Tire Service solution <span aria-hidden="true">→</span></a>
            )}
            <div className="models">
              <p className="models-q">How does your business purchase?</p>
              <div className="seg-toggle" role="radiogroup" aria-label="Business model">
                {s.models.map((m) => (
                  <button key={m.id} role="radio" aria-checked={model === m.id}
                    className={model === m.id ? 'on' : ''} onClick={() => setModel(m.id)}>{m.label}</button>
                ))}
              </div>
              <p className="models-a">{s.models.find((m) => m.id === model).text}</p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Partner() {
  const p = home.partner;
  const [step, setStep] = useState(p.steps[0].id);
  const idx = p.steps.findIndex((s) => s.id === step);
  const ids = p.steps.map((s) => s.id);
  return (
    <section className="band band-dark" aria-labelledby="partner-h">
      <div className="wrap">
        <Reveal className="section-head">
          <p className="eyebrow">How we partner</p>
          <h2 id="partner-h" className="h2">{p.title}</h2>
          <p className="lead">{p.lead}</p>
        </Reveal>
        <Reveal className="process">
          <div className="process-track" role="tablist" aria-label="Partnership process">
            <span className="process-fill" style={{ width: `${(idx / (p.steps.length - 1)) * 100}%` }} aria-hidden="true" />
            {p.steps.map((s, i) => (
              <button key={s.id} id={`tab-${s.id}`} role="tab" aria-selected={step === s.id}
                tabIndex={step === s.id ? 0 : -1}
                className={`process-step ${i <= idx ? 'is-done' : ''} ${step === s.id ? 'is-sel' : ''}`}
                onClick={() => setStep(s.id)} onKeyDown={(e) => arrowNav(e, ids, step, setStep)}>
                <span className="dot" aria-hidden="true" />
                <span className="label">{s.label}</span>
              </button>
            ))}
          </div>
          <div className="process-panel" role="tabpanel" aria-labelledby={`tab-${step}`} key={step}>
            <h3 className="h3">{p.steps[idx].label}</h3>
            <p>{p.steps[idx].body}</p>
            <div className="process-nav">
              <button className="btn-text" disabled={idx === 0} onClick={() => setStep(ids[idx - 1])}>← Previous</button>
              <button className="btn-text" disabled={idx === ids.length - 1} onClick={() => setStep(ids[idx + 1])}>Next →</button>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Levels() {
  const l = home.levels;
  return (
    <section className="band" aria-labelledby="levels-h">
      <div className="wrap">
        <Reveal className="section-head">
          <p className="eyebrow">The platform</p>
          <h2 id="levels-h" className="h2">{l.title}</h2>
          <p className="lead">{l.lead}</p>
        </Reveal>
        <div className="levels">
          {[l.essential, l.enterprise].map((x, i) => (
            <Reveal key={x.name} className="level" delay={i * 120}>
              <p className="level-tag">{x.tag}</p>
              <h3 className="h3">{x.name}</h3>
              <p>{x.text}</p>
            </Reveal>
          ))}
        </div>
        <Reveal className="levels-foot">
          <a href="#platform" className="text-link">Compare platform capabilities <span aria-hidden="true">→</span></a>
        </Reveal>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <Hero />
      <Why />
      <Provide />
      <Serve />
      <Partner />
      <Levels />
      <Closing title="Let’s talk about how your business purchases."
        text="Tell us how ordering works across your operation today. We’ll help you find the simplest way forward." />
    </>
  );
}
