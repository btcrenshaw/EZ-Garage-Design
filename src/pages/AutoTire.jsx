import { useState } from 'react';
import { autoTire as A } from '../data/content.js';
import Reveal from '../components/Reveal.jsx';
import Closing from '../components/Closing.jsx';
import ShopSimulation from '../components/ShopSimulation.jsx';
import ChallengeExplorer from '../components/ChallengeExplorer.jsx';

function Hero() {
  return (
    <section className="tire-hero" aria-labelledby="at-h">
      <div className="wrap tire-hero-inner">
        <p className="kicker">Auto & Tire Service Solutions</p>
        <h1 id="at-h" className="h1">{A.heroTitle}</h1>
        <p className="lead">{A.heroLead}</p>
        <ul className="for-list" aria-label="Written for">
          <li>Shop managers</li><li>Regional operators</li><li>Corporate leadership</li>
        </ul>
        <a href="#contact" className="btn btn-red tire-hero-cta">Contact Us <span aria-hidden="true">→</span></a>
      </div>
    </section>
  );
}

function Challenges() {
  return (
    <section className="band band-gray" aria-labelledby="ch-h">
      <div className="wrap">
        <Reveal className="section-head">
          <p className="eyebrow">Everyday challenges</p>
          <h2 id="ch-h" className="h2">What is getting in the way of your shops?</h2>
          <p className="lead">Explore one challenge at a time, or select all the challenges that apply to build a picture of your EZ Garage solution.</p>
        </Reveal>
        <ChallengeExplorer challenges={A.challenges} solutionLabel="Auto & Tire Service" audience="your shops" />
      </div>
    </section>
  );
}

function Experience() {
  return (
    <section className="band" aria-labelledby="exp-h">
      <div className="wrap">
        <Reveal className="section-head">
          <p className="eyebrow">A typical shop ordering experience</p>
          <h2 id="exp-h" className="h2">One week of ordering, without the chasing.</h2>
          <p className="lead">Play the role of a shop manager. Add supplies as needs come up, let the routine order run on its day, handle an urgent need and see where every order stands.</p>
        </Reveal>
        <Reveal><ShopSimulation /></Reveal>
      </div>
    </section>
  );
}

function Products() {
  const [open, setOpen] = useState(new Set());
  const toggle = (id) => setOpen((s) => { const n = new Set(s); n.has(id) ? n.delete(id) : n.add(id); return n; });
  const all = open.size === A.products.length;
  return (
    <section className="band band-gray" aria-labelledby="pr-h">
      <div className="wrap split">
        <Reveal className="split-head">
          <p className="eyebrow">Around the wheel</p>
          <h2 id="pr-h" className="h2">{A.productsTitle}</h2>
          <p className="body-muted">{A.productsLead}</p>
          <p className="body-muted">Your catalog is curated for your business, so the products your shops buy to use are the products you have approved.</p>
        </Reveal>
        <Reveal className="cats">
          <div className="cats-bar">
            <span>{A.products.length} product categories</span>
            <button className="btn-text" onClick={() => setOpen(all ? new Set() : new Set(A.products.map((p) => p.id)))}>
              {all ? 'Collapse all' : 'Expand all'}
            </button>
          </div>
          {A.products.map((p) => (
            <div key={p.id} className={`cat ${open.has(p.id) ? 'is-open' : ''}`}>
              <button aria-expanded={open.has(p.id)} onClick={() => toggle(p.id)}>
                <span>{p.name}</span><span className="plus" aria-hidden="true" />
              </button>
              <div className="cat-body"><div>
                <ul>{p.examples.map((e) => <li key={e}>{e}</li>)}</ul>
              </div></div>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}

function Network() {
  return (
    <section className="band band-dark" aria-labelledby="nw-h">
      <div className="wrap pin">
        <Reveal className="section-head">
          <p className="eyebrow">Growing service networks</p>
          <h2 id="nw-h" className="h2">{A.networkTitle}</h2>
          <p className="lead">{A.networkLead}</p>
        </Reveal>
        <div className="pin-body">
        <div className="network">
          {A.network.map((n, i) => (
            <Reveal key={n.id} className="level" delay={i * 120}>
              <p className="level-tag">{n.level}</p>
              <h3 className="h3">{n.title}</h3>
              <p>{n.body}</p>
            </Reveal>
          ))}
        </div>
        <Reveal className="levels-foot">
          <a href="#platform" className="text-link">See platform capabilities and the full comparison <span aria-hidden="true">→</span></a>
        </Reveal>
        </div>
      </div>
    </section>
  );
}

export default function AutoTire() {
  return (
    <>
      <Hero />
      <Challenges />
      <Experience />
      <Products />
      <Network />
      <Closing title="Let’s make purchasing easier for your shops."
        text="Tell us about your locations, the products you buy and how ordering works today." />
    </>
  );
}
