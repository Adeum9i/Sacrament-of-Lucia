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
    this.state = { ...data };
    this.leaving = false;
    this.map = maps.get(data.map);
    render(this, this.map, reduced());
    this.hero = lucia(this).setPosition(data.x, data.y);
    this.direction = controls(this, el("stick"));
    const camera = this.cameras.main;
    const resize = () =>
      camera.setZoom(Math.min(this.scale.height / 650, this.scale.width / 960));
    resize();
    this.scale.on("resize", resize);
    camera.startFollow(this.hero);
    if (!reduced()) camera.fadeIn(360);
    el("place").textContent = this.map.name;
    el("hud").hidden = false;
    const status = document.querySelector("output");
    status.textContent = "";
    let timer;
    const save = () => write("save", this.state);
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
  }
  update(time, delta) {
    if (this.leaving || innerHeight > innerWidth) return;
    const [x, y] = this.direction();
    move(this.map, this.state, x, y, delta);
    const bob = !reduced() && (x || y) ? Math.sin(time / 57) * 2 : 0;
    this.hero.setPosition(this.state.x, this.state.y).setDepth(this.state.y);
    this.hero.scaleY = 1 + bob / 68;
    if (x) this.hero.scaleX = Math.sign(x);
  }
}
