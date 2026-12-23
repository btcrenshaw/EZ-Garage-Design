// Line drawing of a heavy-duty service bay. Each zone matches a product
// category id in src/data/solutions/heavy-duty-fleet.js; selecting a zone or
// its numbered marker selects the category.
const Wheel = ({ x, y, r = 34 }) => (
  <g>
    <circle cx={x} cy={y} r={r} className="sb-fill" />
    <circle cx={x} cy={y} r={r * 0.58} />
    <circle cx={x} cy={y} r={r * 0.2} />
  </g>
);

const ZONES = {
  fluid: {
    at: [292, 66],
    art: (
      <>
        <path d="M206 92h150" />
        {[222, 264, 306].map((x) => (
          <g key={x}>
            <path d={`M${x} 92v10`} />
            <circle cx={x + 6} cy="116" r="15" className="sb-fill" />
            <circle cx={x + 6} cy="116" r="6" />
          </g>
        ))}
        <path d="M243 116v64M285 116v44M327 116v56" />
        <path d="M239 180h8v12h-8zM281 160h8v12h-8zM323 172h8v12h-8z" className="sb-fill" />
      </>
    ),
  },
  mro: {
    at: [82, 152],
    art: (
      <>
        <path d="M34 178h96v252M34 178v252M34 240h96M34 302h96M34 364h96" />
        <path d="M42 214h22v26H42zM70 206h20v34H70zM98 218h24v22H98zM42 276h36v26H42zM86 270h16v32H86zM106 270h16v32h-16zM42 334h24v30H42zM74 342h48v22H74z" className="sb-fill" />
        <path d="M46 392h30v38H46zM88 398h34v32H88z" className="sb-fill" />
      </>
    ),
  },
  shop: {
    at: [196, 268],
    art: (
      <>
        <path d="M150 340h92M158 340v90M234 340v90M158 396h76" />
        <path d="M168 340v-12h26v12M200 340v-8h30v8" className="sb-fill" />
        <path d="M152 300h88M160 300v14M174 300v20M188 300v12M202 300v18M216 300v13M230 300v20" />
        <rect x="166" y="404" width="58" height="22" rx="11" className="sb-fill" />
      </>
    ),
  },
  diagnostics: {
    at: [770, 252],
    art: (
      <>
        <path d="M752 340h54M758 340v82M800 340v82M758 384h42" />
        <path d="M762 304h36v28h-36zM756 340l6-8h36l6 8z" className="sb-fill" />
        <path d="M768 322l6-8 6 6 8-10 5 6" />
        <circle cx="762" cy="426" r="4" /><circle cx="796" cy="426" r="4" />
        <path d="M758 350c-26 10-20 44-48 34" />
      </>
    ),
  },
  tools: {
    at: [852, 276],
    art: (
      <>
        <path d="M826 310h54v112h-54z" className="sb-fill" />
        <path d="M826 330h54M826 348h54M826 366h54M826 394h54M845 320h16M845 339h16M845 357h16M845 380h16M845 408h16" />
        <circle cx="836" cy="426" r="4" /><circle cx="870" cy="426" r="4" />
      </>
    ),
  },
  lifting: {
    at: [452, 462],
    art: (
      <>
        <path d="M424 430l16-46h24l16 46z" className="sb-fill" />
        <path d="M446 384v-14h12v14M432 408h40" />
        <path d="M556 430l16-46h24l16 46z" className="sb-fill" />
        <path d="M578 384v-14h12v14M564 408h40" />
      </>
    ),
  },
  wheel: {
    at: [338, 462],
    art: (
      <>
        <Wheel x={338} y={390} r={38} />
        <Wheel x={396} y={338} r={34} />
        <path d="M296 430h84M296 430v-56M304 430l8-8M372 430l-8-8" />
      </>
    ),
  },
  mobile: {
    at: [1034, 262],
    art: (
      <>
        <path d="M950 304h104l34 44 34 10v50H950z" className="sb-fill" />
        <path d="M1050 314l24 34h-24zM950 356h92M972 304v52M1000 304v52M1028 304v52M950 380h92" />
        <path d="M956 304v-10h88v10" />
        <Wheel x={984} y={408} r={22} />
        <Wheel x={1088} y={408} r={22} />
      </>
    ),
  },
};

export default function ServiceBay({ products, selected, onSelect }) {
  return (
    <svg className="sb" viewBox="0 0 1150 500" role="group" aria-label="Heavy-duty service bay. Select a numbered point to see product types.">
      {/* Building, bay door and floor */}
      <g className="sb-base" aria-hidden="true">
        <path d="M14 430h1122" className="sb-floor" />
        <path d="M18 430V66L470 20l452 46v364M18 78h904M902 78v352" />
        <path d="M906 130h12M906 146h12M906 162h12" />
      </g>
      {/* Tractor, raised for service: context for the zones around it */}
      <g className="sb-truck" aria-hidden="true">
        <path d="M352 346h352v24H352z" className="sb-fill" />
        <path d="M372 346v-14h70v14" className="sb-fill" />
        <path d="M456 346V176c0-10 6-16 16-18l62-14c10-2 16 4 20 12l28 52 6 36h92c14 0 22 8 24 22l6 80h-46a34 34 0 0 0-68 0z" className="sb-fill" />
        <path d="M528 346V212h54M544 224h32l8 38h-40zM544 280h10M456 330h72M468 196h40v34h-40z" />
        <path d="M604 262h72M692 270v66M702 290v44M700 346h22v18h-22z" />
        <path d="M446 346V130h8v216" className="sb-fill" />
        <path d="M530 366h54v14h-54z" className="sb-fill" />
        <Wheel x={634} y={352} r={34} />
        <circle cx="484" cy="352" r="12" className="sb-fill" />
      </g>
      {products.map((p, i) => {
        const z = ZONES[p.id];
        const on = selected === p.id;
        return (
          <g key={p.id} className={`sb-zone ${on ? 'is-on' : ''}`} role="button" tabIndex={0} aria-pressed={on}
            aria-label={`${i + 1}. ${p.name}`} onClick={() => onSelect(p.id)}
            onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onSelect(p.id); } }}>
            <g className="sb-art">{z.art}</g>
            <circle className="sb-hit" cx={z.at[0]} cy={z.at[1]} r="34" />
            <circle className="sb-pin" cx={z.at[0]} cy={z.at[1]} r="17" />
            <text x={z.at[0]} y={z.at[1] + 5.5}>{i + 1}</text>
          </g>
        );
      })}
    </svg>
  );
}

// Front view of a multi-bay facility: stands in for a facility photograph.
export function FacilityDrawing() {
  return (
    <svg className="hd-facility" viewBox="30 50 780 470" role="img" aria-label="Line drawing of a maintenance facility with three equipped service bays">
      <path d="M40 470h760" className="f-floor" />
      <path d="M70 470V170l350-70 350 70v300M70 190h700M70 226h700" />
      {[96, 314, 532].map((x, i) => (
        <g key={x}>
          <path d={`M${x} 470V250h212v220M${x} 268h212M${x} 282h212`} />
          <path className="f-red" d={`M${x + 86} 244h40`} />
          {/* truck nose-on */}
          <path d={`M${x + 58} 432V338c0-14 8-22 22-22h52c14 0 22 8 22 22v94z`} />
          <path d={`M${x + 70} 330h72l6 36H${x + 64}zM${x + 80} 380h52v38h-52zM${x + 88} 380v38M${x + 97} 380v38M${x + 106} 380v38M${x + 115} 380v38M${x + 124} 380v38`} />
          <path d={`M${x + 60} 432h20v38h-20zM${x + 132} 432h20v38h-20zM${x + 50} 340v30M${x + 162} 340v30M${x + 54} 420h104`} />
          {/* bay equipment */}
          {i !== 1 && <path d={`M${x + 12} 470v-66h28v66M${x + 12} 420h28M${x + 12} 436h28M${x + 12} 452h28`} />}
          {i === 1 && <path d={`M${x + 14} 470V330M${x + 26} 470V330M${x + 8} 470h26M${x + 14} 350h12M${x + 14} 380h12M${x + 14} 410h12M${x + 14} 440h12`} />}
          <path d={`M${x + 172} 470v-40h30v40M${x + 168} 430h38M${x + 178} 430v-14h18v14`} />
          <path d={`M${x + 176} 282v14`} /><circle cx={x + 176} cy="306" r="10" /><path d={`M${x + 186} 306v50`} />
        </g>
      ))}
    </svg>
  );
}
