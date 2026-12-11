import { useMemo, useState } from 'react';
import { platform as P } from '../data/content.js';
import Reveal from '../components/Reveal.jsx';
import Closing from '../components/Closing.jsx';
import { arrowNav } from '../components/Tabs.js';
import devices from '../assets/ez-garage-devices.png';

// Animated scale between the two levels: every column keeps the Essential
// foundation (charcoal) and gains layers (red) as requirements grow.
function ComplexityScale() {
  const cols = [1, 2, 3, 4, 5];
  return (
    <div className="cx-scale" aria-hidden="true">
      <svg viewBox="0 0 220 132" className="cx-svg">
        {cols.map((n, c) => (
          <g key={n} transform={`translate(${14 + c * 42} 0)`}>
            {Array.from({ length: n }, (_, k) => (
              <rect key={k} x="0" y={92 - k * 14} width="24" height="10" rx="2"
                className={`cx-block ${k === 0 ? 'cx-base' : 'cx-layer'}`}
                style={{ '--d': `${(c * 0.32 + k * 0.12).toFixed(2)}s` }} />
            ))}
          </g>
        ))}
        <line x1="8" y1="112" x2="206" y2="112" className="cx-axis" />
        <path d="M201 107 L208 112 L201 117" className="cx-head" />
        <circle cx="12" cy="112" r="3.5" className="cx-dot" />
      </svg>
      <div className="cx-labels"><span>Standard</span><span>Complex</span></div>
      <p className="cx-cap">Requirements</p>
    </div>
  );
}

function Hero() {
  return (
    <section className="hero band hero-plain">
      <div className="wrap platform-intro">
        <div>
          <p className="kicker">Platform</p>
          <h1 className="h1">{P.introTitle}</h1>
          <p className="lead">{P.introParagraphs[0]}</p>
          <p className="body-muted">{P.introParagraphs[1]}</p>
        </div>
        <figure className="devices">
          <img src={devices} alt="The EZ Garage purchasing site shown on a desktop monitor, a tablet and a mobile phone" width="1066" height="450" />
          <figcaption>{P.devicesCaption}</figcaption>
        </figure>
      </div>
      <div className="wrap platform-levels">
        <h2 className="h2">{P.heroTitle}</h2>
        <p className="lead lead-wide">{P.heroLead}</p>
        <div className="tiers">
          <div className="tier">
            <p className="level-tag">Simplify & Control</p>
            <h2 className="h3">EZ Garage Essential</h2>
            <p>{P.essentialSummary}</p>
          </div>
          <ComplexityScale />
          <div className="tier">
            <p className="level-tag">Connect & Optimize</p>
            <h2 className="h3">EZ Garage Enterprise</h2>
            <p>{P.enterpriseSummary}</p>
          </div>
        </div>
        <p className="distinction"><span aria-hidden="true" className="tick" />{P.distinction}</p>
      </div>
    </section>
  );
}

function Fit() {
  const [on, setOn] = useState(new Set(['catalog', 'approvals']));
  const toggle = (id) => setOn((s) => { const n = new Set(s); n.has(id) ? n.delete(id) : n.add(id); return n; });
  const ent = P.fitQuestions.filter((q) => q.level === 'enterprise' && on.has(q.id)).length;
  const result = on.size === 0
    ? { name: 'Select the statements that describe your business.', text: '' }
    : ent === 0
      ? { name: 'EZ Garage Essential is likely a fit.', text: 'Your requirements describe a complete, standard digital purchasing solution.' }
      : { name: 'EZ Garage Enterprise is worth discussing.', text: 'Some of your requirements call for configuration, connectivity or program support beyond the Essential foundation. Enterprise scope is confirmed through discovery.' };
  return (
    <section className="band band-gray" aria-labelledby="fit-h">
      <div className="wrap split">
        <Reveal className="split-head">
          <p className="eyebrow">Which level fits</p>
          <h2 id="fit-h" className="h2">Start with your requirements, not your size.</h2>
          <p className="body-muted">A two-location business with ERP requirements may need Enterprise. A large network with straightforward needs may be well served by Essential.</p>
        </Reveal>
        <Reveal className="fit">
          <ul className="fit-list">
            {P.fitQuestions.map((q) => (
              <li key={q.id}>
                <label className={`check ${on.has(q.id) ? 'on' : ''}`}>
                  <input type="checkbox" checked={on.has(q.id)} onChange={() => toggle(q.id)} />
                  <span className="box" aria-hidden="true" />
                  <span>{q.text}</span>
                </label>
              </li>
            ))}
          </ul>
          <div className="fit-result" aria-live="polite">
            <p className="fit-name">{result.name}</p>
            {result.text && <p>{result.text}</p>}
            <p className="fine">A starting point for conversation, not a recommendation or quote.</p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function FlowStrip({ steps }) {
  return (
    <div className="flowstrip">
      {steps.map((s, i) => (
        <div key={s} className="fs-node" style={{ animationDelay: `${i * 140}ms` }}>
          <span className="fs-box">{s}</span>
          {i < steps.length - 1 && <span className="fs-arrow" aria-hidden="true" />}
        </div>
      ))}
    </div>
  );
}

function Essential() {
  const [sel, setSel] = useState(P.essential[0].id);
  const ids = P.essential.map((e) => e.id);
  const active = P.essential.find((e) => e.id === sel);
  return (
    <section className="band" aria-labelledby="ess-h">
      <div className="wrap pin">
        <Reveal className="section-head">
          <p className="eyebrow">EZ Garage Essential · Simplify & Control</p>
          <h2 id="ess-h" className="h2">A complete purchasing foundation.</h2>
          <p className="lead">Everything a business needs to order approved products consistently, with standard controls and clear visibility.</p>
        </Reveal>
        <div className="pin-body">
        <Reveal className="selector">
          <div className="selector-list" role="tablist" aria-orientation="vertical" aria-label="Essential capabilities">
            {P.essential.map((e) => (
              <button key={e.id} id={`tab-${e.id}`} role="tab" aria-selected={sel === e.id}
                tabIndex={sel === e.id ? 0 : -1} className="sel-tab"
                onClick={() => setSel(e.id)} onKeyDown={(ev) => arrowNav(ev, ids, sel, setSel)}>{e.title}</button>
            ))}
          </div>
          <div className="selector-panel" role="tabpanel" aria-labelledby={`tab-${sel}`} key={sel}>
            <h3 className="h3">{active.title}</h3>
            <p>{active.body}</p>
            <div className="concept">
              <FlowStrip steps={active.flow} />
              <p className="concept-note">Conceptual workflow illustration. Not an EZ Garage screen.</p>
            </div>
          </div>
        </Reveal>
        </div>
      </div>
    </section>
  );
}

function Enterprise() {
  const [open, setOpen] = useState(null);
  return (
    <section className="band band-dark" aria-labelledby="ent-h">
      <div className="wrap split">
        <Reveal className="split-head">
          <p className="eyebrow">EZ Garage Enterprise · Connect & Optimize</p>
          <h2 id="ent-h" className="h2">Built on the Essential foundation.</h2>
          <p className="body-muted">{P.enterpriseNote}</p>
          <p className="scope-note">{P.enterpriseScope}</p>
        </Reveal>
        <Reveal className="stack">
          {P.enterprise.map((e, i) => (
            <div key={e.id} className={`stack-layer ${open === e.id ? 'is-open' : ''}`} style={{ '--i': i }}>
              <button aria-expanded={open === e.id} onClick={() => setOpen(open === e.id ? null : e.id)}>
                <span>{e.title}</span><span className="plus" aria-hidden="true" />
              </button>
              <div className="stack-body"><div><p>{e.body}</p></div></div>
            </div>
          ))}
          <div className="stack-base">
            <span>Essential purchasing foundation</span>
            <small>Portal · Catalog · Ordering · Approvals · Visibility · Support</small>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

// Four arcs around a center: Simplify, Control, Connect, Optimize.
function arc(cx, cy, r1, r2, a0, a1) {
  const p = (r, a) => [cx + r * Math.cos(a), cy + r * Math.sin(a)];
  const [x1, y1] = p(r2, a0), [x2, y2] = p(r2, a1), [x3, y3] = p(r1, a1), [x4, y4] = p(r1, a0);
  return `M${x1},${y1} A${r2},${r2} 0 0 1 ${x2},${y2} L${x3},${y3} A${r1},${r1} 0 0 0 ${x4},${y4} Z`;
}

function Value() {
  const v = P.value;
  const [sel, setSel] = useState(v.areas[0].id);
  const active = v.areas.find((a) => a.id === sel);
  const gap = 0.05;
  return (
    <section className="band" aria-labelledby="val-h">
      <div className="wrap pin">
        <Reveal className="section-head">
          <p className="eyebrow">Connected value</p>
          <h2 id="val-h" className="h2">{v.title}</h2>
          <p className="lead">{v.lead}</p>
        </Reveal>
        <div className="pin-body">
        <Reveal className="value-grid">
          <svg viewBox="0 0 360 360" className="wheel" role="group" aria-label="Simplify, Control, Connect, Optimize">
            {v.areas.map((a, i) => {
              const a0 = -Math.PI / 2 + (i * Math.PI) / 2 + gap;
              const a1 = -Math.PI / 2 + ((i + 1) * Math.PI) / 2 - gap;
              const mid = (a0 + a1) / 2;
              return (
                <g key={a.id} className={`wheel-seg ${sel === a.id ? 'is-sel' : ''}`} tabIndex={0} role="button"
                  aria-pressed={sel === a.id} aria-label={a.label}
                  onClick={() => setSel(a.id)}
                  onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setSel(a.id); } }}>
                  <path d={arc(180, 180, 92, 170, a0, a1)} />
                  <text x={180 + 131 * Math.cos(mid)} y={180 + 131 * Math.sin(mid) + 5} textAnchor="middle">{a.label}</text>
                </g>
              );
            })}
            <circle cx="180" cy="180" r="78" className="wheel-core" />
            <text x="180" y="174" textAnchor="middle" className="wheel-core-t">Platform</text>
            <text x="180" y="196" textAnchor="middle" className="wheel-core-t">+ ISN</text>
          </svg>
          <div className="value-panel" aria-live="polite" key={sel}>
            <h3 className="h3">{active.label}</h3>
            <p className="value-line">{active.line}</p>
            <dl className="value-dl">
              <div><dt>The platform</dt><dd>{active.platform}</dd></div>
              <div><dt>ISN</dt><dd>{active.isn}</dd></div>
              <div><dt>For your business</dt><dd>{active.result}</dd></div>
            </dl>
          </div>
        </Reveal>
        </div>
      </div>
    </section>
  );
}

function Matrix() {
  const [open, setOpen] = useState(false);
  const [diff, setDiff] = useState(false);
  const rows = useMemo(() => (diff ? P.matrix.filter((r) => r[1] !== r[2]) : P.matrix), [diff]);
  const cell = (v) => <span className={`mx mx-${v === '—' ? 'none' : v.toLowerCase()}`}>{v === '—' ? <span aria-label="Not included">—</span> : v}</span>;
  return (
    <section className="band band-gray" aria-labelledby="mx-h">
      <div className="wrap pin">
        <Reveal className="section-head">
          <p className="eyebrow">Capability comparison</p>
          <h2 id="mx-h" className="h2">Essential and Enterprise, side by side.</h2>
          <p className="lead">Every Enterprise program includes the Essential foundation. Enterprise configurations are defined by the agreed program.</p>
        </Reveal>
        <div className="pin-body">
        <div className={`matrix ${open ? 'is-open' : ''}`}>
          <div className="matrix-bar">
            <button className="btn btn-line" aria-expanded={open} aria-controls="matrix-table" onClick={() => setOpen((o) => !o)}>
              {open ? 'Hide detailed comparison' : `View detailed comparison (${P.matrix.length} capabilities)`}
            </button>
            {open && (
              <label className="switch">
                <input type="checkbox" checked={diff} onChange={(e) => setDiff(e.target.checked)} />
                <span className="track" aria-hidden="true" />
                Show only differences
              </label>
            )}
          </div>
          {open && (
            <div className="table-wrap" id="matrix-table">
              <table>
                <thead>
                  <tr><th scope="col">Capability</th><th scope="col">Essential</th><th scope="col">Enterprise</th></tr>
                </thead>
                <tbody>
                  {rows.map((r) => (
                    <tr key={r[0]}><th scope="row">{r[0]}</th><td>{cell(r[1])}</td><td>{cell(r[2])}</td></tr>
                  ))}
                </tbody>
              </table>
              <p className="fine">Standard: provided as part of Essential. Configurable: tailored to the agreed Enterprise program, subject to customer requirements, technical discovery and scope.</p>
            </div>
          )}
        </div>
        </div>
      </div>
    </section>
  );
}

export default function Platform() {
  return (
    <>
      <Hero />
      <Fit />
      <Essential />
      <Enterprise />
      <Value />
      <Matrix />
      <Closing title="Find the right level for your requirements."
        text="We’ll walk through how your business purchases today and which capabilities your program needs." />
    </>
  );
}
