import { maps } from "../maps/index.js";
export function discoveries(state) {
  const ids = Array.isArray(state.visited) ? state.visited : [];
  return [...new Set([...ids, state.map].filter((id) => maps.has(id)))];
}
export function nearbyExit(state) {
  return maps
    .get(state.map)
    .exits.find(
      (e) => Math.hypot((state.x - e.x) / 83, (state.y - e.y) / 65) <= 1,
    );
}
export function destination(state, target, walking = false) {
  if (!maps.has(target) || target === state.map) return null;
  let { x, y } = maps.get(target).spawn;
  if (walking) {
    const exit = nearbyExit(state);
    if (exit?.to !== target) return null;
    [x, y] = exit.arrival;
  } else if (!discoveries(state).includes(target)) return null;
  const visited = discoveries(state);
  if (!visited.includes(target)) visited.push(target);
  return {
    ...state,
    map: target,
    x,
    y,
    visited,
  };
}
