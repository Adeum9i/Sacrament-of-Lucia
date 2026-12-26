import { bindAtlas } from "./atlas.js";
import { destination, discoveries, nearbyExit } from "../systems/travel.js";
import { letter } from "../chapters/prologue.js";
import Phaser from "phaser";
import { maps } from "../maps/index.js";
import { render } from "../maps/render.js";
import { lucia } from "../characters/lucia.js";
import { move } from "../systems/world.js";
import { write } from "../systems/storage.js";
import { controls } from "../systems/input.js";
import { el, reduced } from "./ui.js";
export class Explore extends Phaser.Scene {
  constructor() {
    super("Explore");
  }
  create(data) {
    this.state = { ...data, visited: discoveries(data) };
    this.leaving = false;
    // Old saves can place Lucia directly on a newly added exit.
    this.onExit = Boolean(nearbyExit(this.state));
    this.map = maps.get(data.map);
    render(this, this.map, reduced());
    this.hero = lucia(this).setDepth(1).setPosition(data.x, data.y);
    this.direction = controls(this, el("stick"));
    const camera = this.cameras.main;
    const resize = () => {
      const { width, height } = this.scale;
      const b = this.map.bounds;
      camera.setZoom(Math.max(height / 860, width / 1460));
      camera.setBounds(b.x, b.y, b.width, b.height);
      camera.setFollowOffset(0, Math.min(174, (height / camera.zoom) * 0.26));
    };
    this.scale.on("resize", resize);
    camera.startFollow(this.hero);
    resize();
    if (!reduced()) camera.fadeIn(360);
    el("location").textContent = this.map.name;
    el("hud").hidden = false;
    const status = document.querySelector("output");
    status.textContent = "";
    let timer;
    const save = () => write("save", this.state);
    this.travel = (id, walking = false) => {
      if (this.leaving) return;
      const next = destination(this.state, id, walking);
      if (!next) return;
      this.discovery = !this.state.visited.includes(id);
      this.leaving = true;
      el("hud").inert = true;
      const duration = reduced() ? 0 : 240;
      if (duration) camera.fadeOut(duration);
      this.time.delayedCall(duration, () => this.scene.restart(next));
    };
    el("hud").inert = false;
    bindAtlas(this.state, this.travel);
    const objective = () => {
      el("journal").hidden = !this.state.readLetter;
      const onward = this.map.exits.find(
        (e) => !this.state.visited.includes(e.to),
      );
      el("objective").textContent =
        data.map !== "chapel"
          ? onward
            ? onward.arrow + " " + maps.get(onward.to).label
            : this.state.readLetter
              ? "Find Isabella"
              : "Return to the chapel"
          : this.state.readLetter
            ? "Find Isabella"
            : "Approach the altar";
    };
    objective();
    function openLetter() {
      el("message").textContent = letter;
      el("letter").showModal();
      el("message").scrollTop = 0;
    }
    el("journal").onclick = openLetter;
    el("printToggle").onclick = () => {
      const printed = el("message").classList.toggle("printed");
      el("printToggle").setAttribute("aria-pressed", String(printed));
    };
    el("inspect").onclick = () => {
      openLetter();
      this.state.readLetter = true;
      objective();
      if (!save()) status.textContent = "Storage unavailable";
    };
    el("inspect").hidden = true;
    el("save").onclick = () => {
      status.textContent = save() ? "Progress saved" : "Storage unavailable";
      timer?.remove();
      timer = this.time.delayedCall(2000, () => (status.textContent = ""));
    };
    const background = () => {
      if (document.hidden) save();
    };
    document.addEventListener("visibilitychange", background);
    window.addEventListener("pagehide", save);
    this.events.once("shutdown", () => {
      this.scale.off("resize", resize);
      document.removeEventListener("visibilitychange", background);
      window.removeEventListener("pagehide", save);
      el("hud").hidden = true;
    });
    el("exit").onclick = () => {
      if (
        this.leaving ||
        (!save() && !window.confirm("Unable to save. Leave anyway?"))
      )
        return;
      this.leaving = true;
      const duration = reduced() ? 0 : 350;
      camera.fadeOut(duration);
      this.time.delayedCall(duration, () => this.scene.start("Title"));
    };
    if (!save()) status.textContent = "Storage unavailable";
    else if (this.discovery) {
      status.textContent = "✦ Fast travel unlocked · " + this.map.label;
      timer = this.time.delayedCall(2200, () => (status.textContent = ""));
    }
    this.discovery = false;
  }
  update(time, delta) {
    if (
      this.leaving ||
      el("letter").open ||
      el("atlas").open ||
      innerHeight > innerWidth
    )
      return;
    const [x, y] = this.direction();
    const oldX = this.state.x,
      oldY = this.state.y;
    move(this.map, this.state, x, y, delta);
    this.hero.setPosition(this.state.x, this.state.y);
    el("inspect").hidden =
      this.state.map !== "chapel" ||
      this.state.y > -95 ||
      Math.abs(this.state.x) > 145;
    const exit = nearbyExit(this.state);
    if (exit && !this.onExit) this.travel(exit.to, true);
    this.onExit = Boolean(exit);
    this.hero.step(this.state.x - oldX, this.state.y - oldY, reduced());
  }
}
