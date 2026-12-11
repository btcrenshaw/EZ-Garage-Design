import { useEffect, useState } from 'react';

// Conceptual illustration: fragmented purchasing (suppliers ship directly to
// every location) resolving into one connected flow through EZ Garage.
const SUP = [90, 210, 330];
const PROD = [
  { y: 120, label: 'Tools', loose: [40, -48] },
  { y: 210, label: 'Equipment', loose: [-26, 62] },
  { y: 300, label: 'Supplies', loose: [52, 30] },
];
const LOC = [60, 160, 260, 360];
const HUB = { x: 390, y: 210 };

const curve = (x1, y1, x2, y2) => {
  const mx = (x1 + x2) / 2;
  return `M${x1},${y1} C${mx},${y1} ${mx},${y2} ${x2},${y2}`;
};

// Direct, tangled supplier-to-location shipments.
const TANGLE = [[0, 0], [0, 2], [0, 3], [1, 1], [1, 3], [1, 0], [2, 2], [2, 0], [2, 1]];

export default function HeroNetwork() {
  const reduce = typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  const [connected, setConnected] = useState(!!reduce);
  const [paused, setPaused] = useState(!!reduce);

  useEffect(() => {
    if (paused) return;
    const t = setTimeout(() => setConnected((c) => !c), connected ? 6500 : 3800);
    return () => clearTimeout(t);
  }, [connected, paused]);

  const inPaths = SUP.map((y, i) => curve(116, y, 182, PROD[i].y));
  const toHub = PROD.map((p) => curve(282, p.y, HUB.x - 56, HUB.y));
  const outPaths = LOC.map((y) => curve(HUB.x + 56, HUB.y, 520, y));

  return (
    <figure className={`hero-net ${connected ? 'is-connected' : 'is-fragmented'}`}>
      <svg viewBox="0 0 640 420" role="img"
        aria-label={connected
          ? 'Suppliers and products connect through EZ Garage to every customer location.'
          : 'Several suppliers shipping separately to each customer location.'}>
        <g className="col-labels">
          <text x="68" y="28" textAnchor="middle">Suppliers</text>
          <text x="232" y="28" textAnchor="middle">Products</text>
          <text x={HUB.x} y="28" textAnchor="middle">Purchasing</text>
          <text x="570" y="28" textAnchor="middle">Your locations</text>
        </g>

        <g className="tangle">
          {TANGLE.map(([s, l], i) => (
            <path key={i} d={curve(116, SUP[s], 520, LOC[l])} />
          ))}
        </g>

        <g className="flow">
          {[...inPaths, ...toHub, ...outPaths].map((d, i) => (
            <path key={i} id={`flow-${i}`} d={d} />
          ))}
        </g>

        {connected && !reduce && (
          <g className="pulses">
            {outPaths.map((d, i) => (
              <circle key={`o${i}`} r="3.5">
                <animateMotion dur="2.4s" begin={`${0.6 + i * 0.35}s`} repeatCount="indefinite" path={d} />
              </circle>
            ))}
            {toHub.map((d, i) => (
              <circle key={`h${i}`} r="3" className="pulse-in">
                <animateMotion dur="1.8s" begin={`${i * 0.4}s`} repeatCount="indefinite" path={d} />
              </circle>
            ))}
          </g>
        )}

        <g className="nodes">
          {SUP.map((y, i) => (
            <g key={i} transform={`translate(20 ${y - 20})`} className="node">
              <rect width="96" height="40" />
              <text x="48" y="25" textAnchor="middle">Supplier</text>
            </g>
          ))}
          {PROD.map((p, i) => (
            <g key={i} className="node prod"
              style={{ transform: connected ? `translate(182px, ${p.y - 20}px)` : `translate(${182 + p.loose[0]}px, ${p.y - 20 + p.loose[1]}px)` }}>
              <rect width="100" height="40" />
              <text x="50" y="25" textAnchor="middle">{p.label}</text>
            </g>
          ))}
          <g className="hub" transform={`translate(${HUB.x} ${HUB.y})`}>
            <rect x="-56" y="-56" width="112" height="112" />
            <text y="-6" textAnchor="middle" className="hub-name">EZ Garage</text>
            <text y="14" textAnchor="middle" className="hub-sub">platform + ISN</text>
          </g>
          {LOC.map((y, i) => (
            <g key={i} transform={`translate(520 ${y - 20})`} className="node loc">
              <rect width="100" height="40" />
              <text x="50" y="25" textAnchor="middle">{`Location ${String.fromCharCode(65 + i)}`}</text>
            </g>
          ))}
        </g>
      </svg>
      <figcaption>
        <button className="state-toggle" onClick={() => { setPaused(true); setConnected((c) => !c); }}
          aria-label="Toggle illustration state">
          <span className={!connected ? 'on' : ''}>Without a single program</span>
          <span className="sep" aria-hidden="true">/</span>
          <span className={connected ? 'on' : ''}>Through EZ Garage</span>
        </button>
        <span className="note">Conceptual illustration</span>
      </figcaption>
    </figure>
  );
}
