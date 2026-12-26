import { el, reduced } from "./dom.js";
export { el, reduced } from "./dom.js";
import { read, write, load } from "../systems/storage.js";
import { prologue } from "./prologue.js";
const prefs = read("preferences");
el("motion").checked =
  prefs?.motion ?? matchMedia("(prefers-reduced-motion: reduce)").matches;
el("rightHand").checked = !!prefs?.right;
function apply() {
  document.body.classList.toggle("reduced", reduced());
  el("stick").classList.toggle("right", el("rightHand").checked);
}
apply();
el("options").onchange = () => {
  apply();
  write("preferences", { motion: reduced(), right: el("rightHand").checked });
};
el("settings").onclick = () => el("options").showModal();
export function title(scene) {
  const menu = el("title");
  menu.hidden = false;
  menu.classList.add("fade");
  menu.inert = false;
  void menu.offsetWidth;
  menu.classList.remove("fade");
  const saved = load();
  el("resume").disabled = !saved;
  function start(data) {
    if (menu.inert || !data) return;
    menu.inert = true;
    menu.classList.add("fade");
    scene.time.delayedCall(reduced() ? 0 : 360, () => {
      menu.hidden = true;
      scene.scene.start("Explore", data);
    });
  }
  el("resume").onclick = () => start(saved);
  el("fresh").onclick = () => prologue(saved, start);
}
