import { useState } from 'react';

// A simple, illustrative simulation of a shop manager's ordering week.
// It is not the EZ Garage interface and does not represent real pricing.
const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'];
const ITEMS = [
  { id: 'clip', group: 'Wheel weights', name: 'Clip-on wheel weights', unit: 'box' },
  { id: 'adh', group: 'Wheel weights', name: 'Adhesive wheel weights', unit: 'box' },
  { id: 'snap', group: 'Valves', name: 'Snap-in valves', unit: 'bag' },
  { id: 'tpms', group: 'Valves', name: 'TPMS service kits', unit: 'kit' },
  { id: 'plug', group: 'Repair supplies', name: 'Tire repair plugs', unit: 'box' },
  { id: 'unit', group: 'Repair supplies', name: 'Repair units', unit: 'box' },
];
const FLOW = ['Submitted', 'Processing', 'Shipped', 'Delivered'];
const THRESHOLD = 12; // illustrative approval threshold, in units
const GOALS = [
  { id: 'add', text: 'Add products to the cart during the week' },
  { id: 'sched', text: 'Let the routine order process on its scheduled day' },
  { id: 'rush', text: 'Submit a rush order for an urgent need' },
  { id: 'approve', text: 'Approve an order routed for review' },
  { id: 'review', text: 'Review order status and activity' },
];

const initial = () => ({ day: 0, cart: {}, orders: [], log: [], next: 1001, done: new Set(), tab: 'orders' });

export default function ShopSimulation() {
  const [s, setS] = useState(initial);
  const [schedDay, setSchedDay] = useState(3);
  const [approvals, setApprovals] = useState(true);

  const units = Object.values(s.cart).reduce((a, b) => a + b, 0);
  const mark = (st, id) => { const d = new Set(st.done); d.add(id); return d; };
  const entry = (st, text) => [{ day: DAYS[st.day], text }, ...st.log].slice(0, 12);

  const place = (st, type) => {
    const n = Object.values(st.cart).reduce((a, b) => a + b, 0);
    const needs = approvals && n > THRESHOLD;
    const order = {
      id: st.next, type, units: n, lines: { ...st.cart },
      status: needs ? 'Awaiting approval' : 'Submitted', placed: DAYS[st.day],
    };
    let log = entry(st, `${type} order ${order.id} placed (${n} units)`);
    if (needs) log = [{ day: DAYS[st.day], text: `Order ${order.id} exceeds ${THRESHOLD} units and was routed to the regional manager` }, ...log];
    return { ...st, cart: {}, orders: [order, ...st.orders], next: st.next + 1, log };
  };

  const add = (item) => setS((st) => ({
    ...st,
    cart: { ...st.cart, [item.id]: (st.cart[item.id] || 0) + 1 },
    log: entry(st, `Added 1 ${item.unit} of ${item.name.toLowerCase()} to the cart`),
    done: mark(st, 'add'),
  }));
  const remove = (id) => setS((st) => {
    const c = { ...st.cart }; c[id] -= 1; if (c[id] <= 0) delete c[id];
    return { ...st, cart: c };
  });

  const rush = () => setS((st) => {
    if (!Object.keys(st.cart).length) return st;
    const n = place(st, 'Rush');
    return { ...n, done: mark(n, 'rush') };
  });

  const nextDay = () => setS((st) => {
    if (st.day >= DAYS.length - 1) return st;
    let n = { ...st, day: st.day + 1 };
    // Move existing orders one step along.
    n.orders = n.orders.map((o) => {
      const i = FLOW.indexOf(o.status);
      return i >= 0 && i < FLOW.length - 1 ? { ...o, status: FLOW[i + 1] } : o;
    });
    if (n.day === schedDay) {
      if (Object.keys(n.cart).length) {
        n = place(n, 'Scheduled');
        n.done = mark(n, 'sched');
      } else {
        n.log = entry(n, 'Scheduled order day: the cart was empty, so nothing was released');
      }
    }
    return n;
  });

  const approve = (id) => setS((st) => ({
    ...st,
    orders: st.orders.map((o) => (o.id === id ? { ...o, status: 'Submitted' } : o)),
    log: entry(st, `Regional manager approved order ${id}`),
    done: mark(st, 'approve'),
  }));

  const showTab = (tab) => setS((st) => ({ ...st, tab, done: st.orders.length ? mark(st, 'review') : st.done }));

  return (
    <div className="sim">
      <div className="sim-top">
        <ol className="sim-goals" aria-label="Try these steps">
          {GOALS.map((g) => (
            <li key={g.id} className={s.done.has(g.id) ? 'done' : ''}>
              <span className="g-check" aria-hidden="true" />{g.text}
              {s.done.has(g.id) && <span className="sr"> (done)</span>}
            </li>
          ))}
        </ol>
        <div className="sim-settings">
          <label>
            <span>Scheduled order day</span>
            <select value={schedDay} onChange={(e) => setSchedDay(Number(e.target.value))}>
              {DAYS.map((d, i) => i > 0 && <option key={d} value={i}>{d}</option>)}
            </select>
          </label>
          <label className="switch">
            <input type="checkbox" checked={approvals} onChange={(e) => setApprovals(e.target.checked)} />
            <span className="track" aria-hidden="true" />
            Route orders over {THRESHOLD} units for approval
          </label>
        </div>
      </div>

      <div className="sim-week" aria-label="Week">
        {DAYS.map((d, i) => (
          <div key={d} className={`day ${i === s.day ? 'is-today' : ''} ${i < s.day ? 'is-past' : ''}`}>
            <span>{d}</span>
            {i === schedDay && <small>Routine order</small>}
          </div>
        ))}
      </div>

      <div className="sim-grid">
        <div className="sim-col">
          <p className="sim-h">Approved catalog</p>
          <ul className="sim-items">
            {ITEMS.map((it) => (
              <li key={it.id}>
                <span><small>{it.group}</small>{it.name}</span>
                <button className="add" onClick={() => add(it)} aria-label={`Add ${it.name}`}>Add</button>
              </li>
            ))}
          </ul>
        </div>

        <div className="sim-col">
          <p className="sim-h">This week’s cart <span className="count">{units} units</span></p>
          {units === 0 ? (
            <p className="empty">The cart is empty. Add products as needs come up during the week.</p>
          ) : (
            <ul className="cart">
              {Object.entries(s.cart).map(([id, q]) => {
                const it = ITEMS.find((x) => x.id === id);
                return (
                  <li key={id}>
                    <span>{it.name}</span>
                    <span className="qty">
                      <button onClick={() => remove(id)} aria-label={`Remove one ${it.name}`}>−</button>
                      {q} {it.unit}{q > 1 ? (it.unit === 'box' ? 'es' : 's') : ''}
                    </span>
                  </li>
                );
              })}
            </ul>
          )}
          {approvals && units > THRESHOLD && <p className="hint">This cart is above the approval threshold and will be routed for review.</p>}
          <div className="sim-actions">
            <button className="btn btn-dark" onClick={nextDay} disabled={s.day === DAYS.length - 1}>
              {s.day === DAYS.length - 1 ? 'End of week' : `Advance to ${DAYS[s.day + 1]}`}
            </button>
            <button className="btn btn-line" onClick={rush} disabled={!units}>Submit rush order</button>
          </div>
        </div>

        <div className="sim-col sim-status">
          <div className="sim-tabs" role="tablist">
            <button role="tab" aria-selected={s.tab === 'orders'} onClick={() => showTab('orders')}>Order status</button>
            <button role="tab" aria-selected={s.tab === 'log'} onClick={() => showTab('log')}>Activity</button>
          </div>
          {s.tab === 'orders' ? (
            s.orders.length === 0 ? <p className="empty">No orders yet this week.</p> : (
              <ul className="orders">
                {s.orders.map((o) => (
                  <li key={o.id}>
                    <div className="o-row">
                      <strong>Order {o.id}</strong>
                      <span className={`o-type ${o.type === 'Rush' ? 'rush' : ''}`}>{o.type}</span>
                    </div>
                    <div className="o-meta">{o.units} units · placed {o.placed}</div>
                    {o.status === 'Awaiting approval' ? (
                      <div className="o-approve">
                        <span className="o-status wait">Awaiting approval</span>
                        <button className="btn-text" onClick={() => approve(o.id)}>Approve as regional manager</button>
                      </div>
                    ) : (
                      <div className="o-track" aria-label={`Status: ${o.status}`}>
                        {FLOW.map((f, i) => (
                          <span key={f} className={i <= FLOW.indexOf(o.status) ? 'on' : ''}>{f}</span>
                        ))}
                      </div>
                    )}
                  </li>
                ))}
              </ul>
            )
          ) : (
            s.log.length === 0 ? <p className="empty">Activity will appear here.</p> : (
              <ul className="log">
                {s.log.map((l, i) => <li key={i}><span>{l.day}</span>{l.text}</li>)}
              </ul>
            )
          )}
        </div>
      </div>

      <div className="sim-foot">
        <span>Illustrative simulation. Not an EZ Garage screen; products, quantities and the approval threshold are examples.</span>
        <button className="btn-text" onClick={() => setS(initial())}>Restart the week</button>
      </div>
    </div>
  );
}
