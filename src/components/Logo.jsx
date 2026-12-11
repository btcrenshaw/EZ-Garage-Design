import logo from '../assets/ez-garage-logo.png';
import poweredColor from '../assets/ez-garage-powered-by-isn-color.png';

// Official EZ Garage logo files, used exactly as supplied.
// Only the display height is set; proportions, colors and artwork are untouched.
const FILES = {
  default: { src: logo, w: 1480, h: 561, alt: 'EZ Garage' },
  poweredColor: { src: poweredColor, w: 750, h: 375, alt: 'EZ Garage, powered by ISN' },
};

export default function Logo({ variant = 'default', className = '' }) {
  const f = FILES[variant];
  return <img src={f.src} alt={f.alt} className={`logo logo-${variant} ${className}`} width={f.w} height={f.h} />;
}
