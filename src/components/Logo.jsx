import logo from '../assets/ez-garage-logo.png';

// The original EZ Garage trademarked logo, used exactly as supplied.
// Only its display height is set; its proportions, colors and crop are untouched.
export default function Logo({ className = '' }) {
  return <img src={logo} alt="EZ Garage" className={`logo ${className}`} width="1480" height="561" />;
}
