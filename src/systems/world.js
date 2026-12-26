export function walkable(map, x, y) {
  return Number.isFinite(x) && Number.isFinite(y) && map.contains(x, y);
}
export function move(map, state, x, y, ms) {
  const step = (190 * Math.min(ms, 50)) / 1000 / Math.max(1, Math.hypot(x, y));
  const nx = state.x + x * step,
    ny = state.y + y * step;
  if (walkable(map, nx, state.y)) state.x = nx;
  if (walkable(map, state.x, ny)) state.y = ny;
}
