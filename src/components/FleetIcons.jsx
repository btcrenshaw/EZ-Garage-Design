// Thin-line icons for the Heavy-Duty & Fleet page, drawn on a 32px grid to
// match the Pick / Pack / Ship icons on About Us.
const PATHS = {
  cost: <><path d="M4 26h24M7 26V16h5v10M14 26V11h5v15M21 26V6h5v20" /></>,
  clock: <><circle cx="16" cy="16" r="11" /><path d="M16 9v7l5 3" /></>,
  wrench: <path d="M26.5 8.500l-4.5 4.5-3-3 4.5-4.5a7 7 0 0 0-8.700 8.900L5 24.200 7.800 27l9.800-9.800a7 7 0 0 0 8.900-8.700z" />,
  sites: <><path d="M16 4v6M16 10H6v6M16 10h10v6M16 10v6" /><path d="M2.5 16h7v10h-7zM12.5 16h7v10h-7zM22.5 16h7v10h-7z" /></>,
  cabinet: <><path d="M6 5h20v20H6zM6 11h20M6 17h20M14 8h4M14 14h4M14 21h4" /><path d="M9 25v3M23 25v3" /></>,
  merge: <><path d="M4 6h5c5 0 4 10 9 10M4 26h5c5 0 4-10 9-10M4 16h23" /><path d="M23 12l4 4-4 4" /></>,
  bay: <><path d="M3 27V12L16 5l13 7v15" /><path d="M8 27V16h16v11M8 20h16M8 23.5h16" /></>,
  forms: <><path d="M11 4h15v19H11z" /><path d="M11 9H6v19h15v-5M15 10h7M15 14h7M15 18h4" /></>,
  report: <><path d="M5 4h22v24H5z" /><path d="M10 22v-5M16 22V10M22 22v-8" /></>,
};

export default function FleetIcon({ name }) {
  return <svg className="hd-icon" viewBox="0 0 32 32" aria-hidden="true">{PATHS[name]}</svg>;
}
