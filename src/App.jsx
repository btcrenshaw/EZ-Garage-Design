import { useEffect, useRef, useState } from 'react';
import { solutions, CONTACT_EMAIL } from './data/content.js';
import { routes, useRoute, go } from './routes.js';
import Logo from './components/Logo.jsx';

// Open the Solutions menu on hover only with a real pointer on a wide screen.
const desktopHover = () => window.matchMedia('(hover: hover) and (min-width: 981px)').matches;

function SolutionsMenu({ current, onNavigate }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  useEffect(() => {
    const close = (e) => { if (ref.current && !ref.current.contains(e.target)) setOpen(false); };
    const esc = (e) => { if (e.key === 'Escape') setOpen(false); };
    document.addEventListener('pointerdown', close);
    document.addEventListener('keydown', esc);
    return () => { document.removeEventListener('pointerdown', close); document.removeEventListener('keydown', esc); };
  }, []);
  const active = solutions.some((s) => s.id === current);
  return (
    <div className={`menu ${open ? 'is-open' : ''}`} ref={ref}
      onMouseEnter={() => desktopHover() && setOpen(true)} onMouseLeave={() => desktopHover() && setOpen(false)}>
      <button className={`nav-link ${active ? 'is-active' : ''}`} aria-expanded={open} aria-haspopup="true"
        onClick={() => setOpen((o) => !o)}>
        Solutions <span className="caret" aria-hidden="true" />
      </button>
      <div className="menu-panel" role="menu">
        <p className="menu-label">Industry solutions</p>
        {solutions.map((s) =>
          s.status === 'live' ? (
            <a key={s.id} role="menuitem" href={`#${s.id}`} className="menu-item"
              onClick={() => { setOpen(false); onNavigate(); }}>
              <span className="menu-title">{s.label}</span>
              <span className="menu-blurb">{s.blurb}</span>
            </a>
          ) : (
            <span key={s.id} role="menuitem" aria-disabled="true" className="menu-item is-planned">
              <span className="menu-title">{s.label} <em>Coming soon</em></span>
              <span className="menu-blurb">{s.blurb}</span>
            </span>
          )
        )}
        <p className="menu-foot">Additional industry solutions will be added over time.</p>
      </div>
    </div>
  );
}

// Pages refined with the full-color logo and gray header gradient.
const BRANDED = ['home', 'about', 'auto-tire-service', 'heavy-duty-fleet'];

function Header({ current }) {
  const [mobile, setMobile] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 8);
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);
  useEffect(() => setMobile(false), [current]);
  const close = () => setMobile(false);
  const link = (id, label) => (
    <a href={`#${id}`} className={`nav-link ${current === id ? 'is-active' : ''}`} onClick={close}
      aria-current={current === id ? 'page' : undefined}>{label}</a>
  );
  return (
    <header className={`site-header ${scrolled ? 'is-scrolled' : ''} ${BRANDED.includes(current) ? 'is-brand' : ''}`}>
      <div className="wrap header-row">
        <a href="#home" className="brand" aria-label="EZ Garage home" onClick={close}>
          <Logo variant={BRANDED.includes(current) ? 'poweredColor' : 'default'} />
        </a>
        <button className="burger" aria-label="Menu" aria-expanded={mobile} onClick={() => setMobile((m) => !m)}>
          <span /><span />
        </button>
        <nav className={`nav ${mobile ? 'is-open' : ''}`} aria-label="Main">
          {link('home', 'Home')}
          {link('platform', 'Platform')}
          <SolutionsMenu current={current} onNavigate={close} />
          {link('about', 'About Us')}
          <a href="#contact" className="nav-cta" onClick={close}>Contact Us</a>
        </nav>
      </div>
    </header>
  );
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap footer-grid">
        <div>
          <Logo />
          <p className="footer-tag">Purchasing Simplified.<br />An ISN Solution.</p>
        </div>
        <nav aria-label="Footer">
          <p className="footer-h">Explore</p>
          <a href="#home">Home</a>
          <a href="#platform">Platform</a>
          <a href="#about">About Us</a>
          <a href="#contact">Contact Us</a>
          <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
        </nav>
        <nav aria-label="Solutions">
          <p className="footer-h">Solutions</p>
          {solutions.map((s) => s.status === 'live'
            ? <a key={s.id} href={`#${s.id}`}>{s.label}</a>
            : <span key={s.id} className="muted">{s.label}</span>)}
        </nav>
      </div>
      <div className="wrap footer-base">
        <span>© {new Date().getFullYear()} ISN. EZ Garage is an ISN purchasing and supply chain solution.</span>
        <span>Website prototype for internal review.</span>
      </div>
    </footer>
  );
}

export default function App() {
  const route = useRoute();
  const Page = routes[route].component;
  useEffect(() => {
    document.title = routes[route].title;
    window.scrollTo(0, 0);
  }, [route]);
  return (
    <>
      <a className="skip" href="#main" onClick={(e) => { e.preventDefault(); document.getElementById('main')?.focus(); }}>Skip to content</a>
      <Header current={route} />
      <main id="main" tabIndex={-1} key={route} className="page-enter">
        <Page go={go} />
      </main>
      <Footer />
    </>
  );
}
