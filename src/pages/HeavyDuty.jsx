import { useState } from 'react';
import { heavyDuty as H } from '../data/content.js';
import Reveal from '../components/Reveal.jsx';
import Closing from '../components/Closing.jsx';
import FleetIcon from '../components/FleetIcons.jsx';
import ServiceBay, { FacilityDrawing } from '../components/ServiceBay.jsx';
import { HANDOFF_KEY } from '../components/ChallengeExplorer.jsx';
import '../styles/heavy-duty.css';

// Routes live in the URL hash, so in-page links scroll instead of navigating.
const scrollToId = (id) => document.getElementById(id)?.scrollIntoView();

function Hero() {
  return (
    <section className="tire-hero hd-hero" aria-labelledby="hd-h">
      <div className="wrap tire-hero-inner">
        <p className="kicker">Heavy-Duty & Fleet Solutions</p>
        <h1 id="hd-h" className="h1">{H.heroTitle}</h1>
        <p className="hd-sub">{H.heroSub}</p>
        <p className="lead">{H.heroLead}</p>
        <div className="actions">
          <button className="btn btn-red" onClick={() => scrollToId('fleet-solutions')}>Explore Fleet Solutions <span aria-hidden="true">→</span></button>
          <a href="#contact" className="btn hd-btn-light">Connect With Our Team</a>
        </div>
      </div>
    </section>
  );
}

function Challenges() {
  const [picked, setPicked] = useState(() => new Set());
  const toggle = (id) => setPicked((s) => { const n = new Set(s); n.has(id) ? n.delete(id) : n.add(id); return n; });
  const chosen = H.challenges.filter((c) => picked.has(c.id));
  // Same handoff the Auto & Tire configurator uses: the contact form lists the selections.
  const handoff = () => {
    try {
      sessionStorage.setItem(HANDOFF_KEY, JSON.stringify({ solution: 'Heavy-Duty & Fleet', challenges: chosen.map((c) => c.label) }));
    } catch { /* storage unavailable: the contact form simply starts empty */ }
  };
  return (
    <section className="band" id="fleet-solutions" aria-labelledby="hc-h">
      <div className="wrap">
        <Reveal className="hd-intro">
          <div>
            <p className="eyebrow">The realities of fleet maintenance</p>
            <h2 id="hc-h" className="h2">{H.challengesTitle}</h2>
            <p className="lead">{H.challengesLead}</p>
          </div>
          <img src={H.challengesPhoto.src} alt={H.challengesPhoto.alt} width="1412" height="918" />
        </Reveal>
        <Reveal>
          <p className="hd-hint" id="hc-hint">Select the challenges you recognize and bring them to a conversation with our team.</p>
          <div className="hd-challenges" role="group" aria-labelledby="hc-hint">
            {H.challenges.map((c) => (
              <button key={c.id} className="hd-ch" aria-pressed={picked.has(c.id)} onClick={() => toggle(c.id)}>
                <span className="hd-ch-top"><FleetIcon name={c.icon} /><span className="hd-box" aria-hidden="true" /></span>
                <span className="hd-ch-name">{c.label}</span>
                <span className="hd-ch-how">{c.how}</span>
              </button>
            ))}
          </div>
          <div className="hd-pick" aria-live="polite">
            {chosen.length > 0 && (
              <>
                <p>{chosen.length === 1 ? '1 challenge selected' : `${chosen.length} challenges selected`}</p>
                <a href="#contact" className="btn btn-red" onClick={handoff}>Discuss with our team <span aria-hidden="true">→</span></a>
                <button className="btn-text" onClick={() => setPicked(new Set())}>Clear</button>
              </>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Segments() {
  const [open, setOpen] = useState(null);
  return (
    <section className="band band-gray" aria-labelledby="hs-h">
      <div className="wrap">
        <Reveal className="section-head">
          <p className="eyebrow">Who we serve</p>
          <h2 id="hs-h" className="h2">{H.segmentsTitle}</h2>
        </Reveal>
        <div className="hd-segs">
          {H.segments.map((s, i) => {
            const on = open === s.id;
            return (
              <Reveal as="article" key={s.id} className={`hd-seg ${on ? 'is-open' : ''}`} delay={(i % 3) * 90}>
                <div className="hd-seg-media">
                  <img src={s.photo} alt={s.alt} width="840" height="560" loading="lazy" />
                  <div className="hd-seg-focus" id={`focus-${s.id}`} aria-hidden={!on}>
                    <p>Where EZ Garage helps</p>
                    <ul>{s.focus.map((f) => <li key={f}>{f}</li>)}</ul>
                  </div>
                </div>
                <h3 className="h3">
                  <button aria-expanded={on} aria-controls={`focus-${s.id}`} onClick={() => setOpen(on ? null : s.id)}>
                    <span>{s.title}</span><span className="plus" aria-hidden="true" />
                  </button>
                </h3>
                <p className="hd-seg-body">{s.body}</p>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function Products() {
  const [sel, setSel] = useState(H.products[0].id);
  // Two independent columns, so opening one category leaves the other in place.
  const half = Math.ceil(H.products.length / 2);
  const row = (p, i) => {
    const on = sel === p.id;
    return (
      <div key={p.id} className={`cat ${on ? 'is-open' : ''}`}>
        <button aria-expanded={on} onClick={() => setSel(on ? null : p.id)}>
          <span className="hd-cat-name"><span className="hd-num" aria-hidden="true">{i + 1}</span>{p.name}</span>
          <span className="plus" aria-hidden="true" />
        </button>
        <div className="cat-body"><div>
          <ul>{p.examples.map((e) => <li key={e}>{e}</li>)}</ul>
        </div></div>
      </div>
    );
  };
  return (
    <section className="band" aria-labelledby="hp-h">
      <div className="wrap">
        <Reveal className="section-head">
          <p className="eyebrow">What we provide</p>
          <h2 id="hp-h" className="h2">{H.productsTitle}</h2>
          <p className="lead">{H.productsLead}</p>
        </Reveal>
        <Reveal className="hd-bay"><ServiceBay products={H.products} selected={sel} onSelect={setSel} /></Reveal>
        <Reveal className="hd-cats">
          <div>{H.products.slice(0, half).map((p, i) => row(p, i))}</div>
          <div>{H.products.slice(half).map((p, i) => row(p, i + half))}</div>
        </Reveal>
        <p className="fine">Categories are representative. Your assortment is defined with you, around the work your shops perform.</p>
      </div>
    </section>
  );
}

function Kitting() {
  return (
    <section className="band band-dark hd-kitting" aria-labelledby="hk-h">
      <div className="wrap">
        <Reveal className="hd-kit-head">
          <div>
            <p className="eyebrow">Kitting and equipment deployment</p>
            <h2 id="hk-h" className="h2">{H.kittingTitle}</h2>
          </div>
          <div>
            <p className="lead">{H.kittingLead}</p>
            <p>{H.kittingBody}</p>
          </div>
        </Reveal>
        <Reveal as="ol" className="hd-steps" aria-label="What we bring together">
          {H.kittingSteps.map((s) => <li key={s}>{s}</li>)}
        </Reveal>
        <div className="hd-kits">
          {H.kits.map((k, i) => (
            <Reveal as="article" key={k.id} className="hd-kit" delay={(i % 2) * 120}>
              <div className="hd-kit-media">
                {k.photo ? <img src={k.photo} alt={k.alt} loading="lazy" /> : <FacilityDrawing />}
              </div>
              <div className="hd-kit-body">
                <h3 className="h3">{k.title}</h3>
                <p>{k.body}</p>
                <ul>{k.points.map((p) => <li key={p}>{p}</li>)}</ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Credits() {
  const credited = H.segments.filter((s) => s.credit);
  if (!credited.length) return null;
  return (
    <div className="hd-credits">
      <details className="wrap">
        <summary>Photo credits</summary>
        <p>
          {credited.map((s) => (
            <span key={s.id}>{s.title}: <a href={s.credit.href} target="_blank" rel="noreferrer">{s.credit.by}</a>. </span>
          ))}
          Cropped, used under <a href="https://creativecommons.org/licenses/by/2.0/" target="_blank" rel="noreferrer">CC BY 2.0</a>.
        </p>
      </details>
    </div>
  );
}

export default function HeavyDuty() {
  return (
    <>
      <Hero />
      <Challenges />
      <Segments />
      <Products />
      <Kitting />
      <Closing title="Let’s build a program around your fleet."
        text="Tell us about your maintenance locations, the equipment you standardize on and how purchasing works today."
        cta="Connect With Our Team" />
      <Credits />
    </>
  );
}
