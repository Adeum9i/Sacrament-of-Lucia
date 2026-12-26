import { maps } from "../maps/index.js";
import { discoveries } from "../systems/travel.js";
import { el } from "./dom.js";

export function bindAtlas(state, travel) {
  const atlas = el("atlas");
  const known = discoveries(state);
  const pins = el("pins");
  pins.style.backgroundImage = 'url("./assets/atlas.png")';
  pins.replaceChildren();
  for (const [id, place] of maps) {
    const button = document.createElement("button");
    const current = id === state.map;
    const locked = !known.includes(id);
    button.dataset.map = id;
    button.disabled = current || locked;
    if (current) button.setAttribute("aria-current", "location");
    button.style.left = place.pin[0] + "%";
    button.style.top = place.pin[1] + "%";
    button.textContent = place.label;
    const caption = document.createElement("em");
    caption.textContent = current
      ? "You are here"
      : locked
        ? "Undiscovered"
        : "Travel";
    button.append(caption);
    button.onclick = () => {
      atlas.close();
      travel(id);
    };
    pins.append(button);
  }
  el("mapButton").onclick = () => atlas.showModal();
  el("closeMap").onclick = () => atlas.close();
  el("mapHint").textContent =
    known.length === maps.size
      ? "All routes explored · Choose a destination"
      : "Walk to a gold marker to unlock fast travel";
}
