import { useState } from 'react';
import Reveal from './Reveal.jsx';
import { arrowNav } from './Tabs.js';

// Reusable challenge-and-solution experience for any industry solution page.
// Driven entirely by the `challenges` array in src/data/solutions/<id>.js.
//
// Two modes:
//   Explore    select one challenge and see challenge / how we help / outcome.
//   Configure  select every challenge that applies and get a combined summary
//              with the level of service that is likely to fit.
export const HANDOFF_KEY = 'ezg-configured-challenges';

export default function ChallengeExplorer({ challenges, solutionLabel, audience = 'you' }) {
  const [mode, setMode] = useState('explore');
  return (
    <div className="cx">
      <div className="cx-modes" role="radiogroup" aria-label="View">
        <button role="radio" aria-checked={mode === 'explore'} className={mode === 'explore' ? 'on' : ''} onClick={() => setMode('explore')}>
          Explore one challenge
        </button>
        <button role="radio" aria-checked={mode === 'configure'} className={mode === 'configure' ? 'on' : ''} onClick={() => setMode('configure')}>
          Configure your solution
        </button>
      </div>
      {mode === 'explore'
        ? <Explore challenges={challenges} audience={audience} />
        : <Configure challenges={challenges} solutionLabel={solutionLabel} />}
    </div>
  );
}

function Explore({ challenges, audience }) {
  const [sel, setSel] = useState(challenges[0].id);
  const ids = challenges.map((c) => c.id);
  const c = challenges.find((x) => x.id === sel);
  return (
    <Reveal className="challenge">
      <div className="ch-list" role="tablist" aria-orientation="vertical" aria-label="Operational challenges">
        {challenges.map((x) => (
          <button key={x.id} id={`tab-${x.id}`} role="tab" aria-selected={sel === x.id} tabIndex={sel === x.id ? 0 : -1}
            className="ch-tab" onClick={() => setSel(x.id)} onKeyDown={(e) => arrowNav(e, ids, sel, setSel)}>
            {x.label}
          </button>
        ))}
      </div>
      <div className="ch-panel" role="tabpanel" aria-labelledby={`tab-${sel}`} key={sel}>
        <div className="ch-row">
          <p className="ch-k">The challenge</p>
          <p className="ch-v ch-problem">{c.challenge}</p>
        </div>
        <div className="ch-row">
          <p className="ch-k">How EZ Garage helps</p>
          <p className="ch-v">{c.how}</p>
          {c.note && <p className="ch-tag">{c.note}</p>}
        </div>
        <div className="ch-row ch-result">
          <p className="ch-k">What it means for {audience}</p>
          <p className="ch-v">{c.means}</p>
        </div>
      </div>
    </Reveal>
  );
}

function Configure({ challenges, solutionLabel }) {
  const [picked, setPicked] = useState(() => new Set());
  const toggle = (id) => setPicked((s) => { const n = new Set(s); n.has(id) ? n.delete(id) : n.add(id); return n; });
  const chosen = challenges.filter((c) => picked.has(c.id));
  const enterprise = chosen.some((c) => c.level === 'enterprise');

  const handoff = () => {
    try {
      sessionStorage.setItem(HANDOFF_KEY, JSON.stringify({ solution: solutionLabel, challenges: chosen.map((c) => c.label) }));
    } catch { /* storage unavailable: the contact form simply starts empty */ }
  };

  return (
    <div className="cfg">
      <fieldset className="cfg-pick">
        <legend>Select every challenge that applies to your business.</legend>
        {challenges.map((c) => (
          <label key={c.id} className={`check ${picked.has(c.id) ? 'on' : ''}`}>
            <input type="checkbox" checked={picked.has(c.id)} onChange={() => toggle(c.id)} />
            <span className="box" aria-hidden="true" />
            <span>{c.label}</span>
          </label>
        ))}
        <div className="cfg-pick-foot">
          <button className="btn-text" onClick={() => setPicked(new Set(challenges.map((c) => c.id)))}>Select all</button>
          <button className="btn-text" onClick={() => setPicked(new Set())} disabled={!picked.size}>Clear</button>
        </div>
      </fieldset>

      <div className="cfg-out" aria-live="polite">
        <p className="cfg-h">Your EZ Garage solution</p>
        {chosen.length === 0 ? (
          <p className="empty">Your configured solution will build here as you select challenges.</p>
        ) : (
          <>
            <ol className="cfg-list">
              {chosen.map((c) => (
                <li key={c.id}>
                  <p className="cfg-c">{c.label}</p>
                  <p className="cfg-how">{c.how}</p>
                  <p className="cfg-means">{c.means}</p>
                </li>
              ))}
            </ol>
            <div className="cfg-fit">
              <p className="level-tag">{enterprise ? 'Connect & Optimize' : 'Simplify & Control'}</p>
              <p className="fit-name">{enterprise ? 'EZ Garage Enterprise is worth discussing.' : 'EZ Garage Essential is likely a fit.'}</p>
              <p>{enterprise
                ? 'At least one of your challenges calls for Enterprise capabilities. Enterprise configurations are confirmed through discovery and the agreed program scope.'
                : 'Every challenge you selected is addressed by the standard Essential purchasing foundation.'}</p>
              <div className="cfg-actions">
                <a href="#contact" className="btn btn-red" onClick={handoff}>Discuss these challenges <span aria-hidden="true">→</span></a>
                <a href="#platform" className="text-link">Compare Essential and Enterprise</a>
              </div>
              <p className="fine">A starting point for conversation, not a recommendation or quote.</p>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
