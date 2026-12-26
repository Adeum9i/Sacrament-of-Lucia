import { maps } from "../maps/index.js";
import { walkable } from "./world.js";
export function read(key) {
  try {
    return JSON.parse(localStorage.getItem("lucia." + key));
  } catch {
    return null;
  }
}
export function write(key, data) {
  try {
    localStorage.setItem("lucia." + key, JSON.stringify(data));
    return true;
  } catch {
    return false;
  }
}
export function load() {
  const s = read("save");
  return s?.version === 1 &&
    maps.has(s.map) &&
    walkable(maps.get(s.map), s.x, s.y)
    ? s
    : null;
}
