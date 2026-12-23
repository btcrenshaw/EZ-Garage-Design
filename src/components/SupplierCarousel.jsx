import { suppliers, suppliersTitle } from '../data/suppliers.js';

function Row({ hidden }) {
  return (
    <ul className="sup-row" aria-hidden={hidden || undefined}>
      {suppliers.map((s) => (
        <li key={s.id} className={`sup-item ${s.onDark ? 'on-dark' : ''}`}>
          <img src={s.src} alt={hidden ? '' : s.name} width={s.w} height={s.h} loading="lazy" decoding="async" />
        </li>
      ))}
    </ul>
  );
}

// A slow, continuous row of supplier logos. The list is rendered twice so the
// loop is seamless; the copy is hidden from assistive technology. Hovering or
// focusing pauses it, and it stays still for reduced-motion users.
export default function SupplierCarousel() {
  return (
    <section className="suppliers" aria-labelledby="sup-h">
      <div className="wrap">
        <h2 id="sup-h" className="sup-title">{suppliersTitle}</h2>
      </div>
      <div className="sup-viewport" tabIndex={0} aria-label="Supplier logos">
        <div className="sup-track">
          <Row />
          <Row hidden />
        </div>
      </div>
    </section>
  );
}
