import { useEffect, useState } from 'react';
import Home from './pages/Home.jsx';
import Platform from './pages/Platform.jsx';
import AutoTire from './pages/AutoTire.jsx';
import HeavyDuty from './pages/HeavyDuty.jsx';
import Contact from './pages/Contact.jsx';
import About from './pages/About.jsx';

// Hash-based routes (#platform, #auto-tire-service ...) so the prototype runs
// on any static host without server configuration.
// Register new solution pages here as they are built.
export const routes = {
  home: { component: Home, title: 'EZ Garage | Purchasing Simplified' },
  platform: { component: Platform, title: 'EZ Garage | Platform' },
  'auto-tire-service': { component: AutoTire, title: 'EZ Garage | Auto & Tire Service Solutions' },
  'heavy-duty-fleet': { component: HeavyDuty, title: 'EZ Garage | Heavy-Duty & Fleet Solutions' },
  about: { component: About, title: 'EZ Garage | About Us' },
  contact: { component: Contact, title: 'EZ Garage | Contact Us' },
};

const read = () => {
  const h = window.location.hash.replace(/^#/, '');
  return routes[h] ? h : 'home';
};

export function useRoute() {
  const [route, setRoute] = useState(read);
  useEffect(() => {
    const on = () => setRoute(read());
    window.addEventListener('hashchange', on);
    return () => window.removeEventListener('hashchange', on);
  }, []);
  return route;
}

export function go(id) {
  window.location.hash = id;
}
