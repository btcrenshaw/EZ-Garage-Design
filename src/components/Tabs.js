// Arrow-key support for a vertical or horizontal list of selectable options.
export function arrowNav(e, ids, current, set) {
  const keys = ['ArrowDown', 'ArrowRight', 'ArrowUp', 'ArrowLeft', 'Home', 'End'];
  if (!keys.includes(e.key)) return;
  e.preventDefault();
  const i = ids.indexOf(current);
  let n = i;
  if (e.key === 'ArrowDown' || e.key === 'ArrowRight') n = (i + 1) % ids.length;
  if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') n = (i - 1 + ids.length) % ids.length;
  if (e.key === 'Home') n = 0;
  if (e.key === 'End') n = ids.length - 1;
  set(ids[n]);
  requestAnimationFrame(() => document.getElementById(`tab-${ids[n]}`)?.focus());
}
