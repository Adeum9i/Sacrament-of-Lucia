import { maps } from "./maps/index.js";
import "@fontsource/kaushan-script/latin-400.css";
import Phaser from "phaser";
import "@fontsource/cinzel/latin-400.css";
import "@fontsource/cinzel/latin-600.css";
import "@fontsource/cinzel-decorative/latin-400.css";
import "./style.css";
import { Explore } from "./scenes/Explore.js";
import { title, el } from "./scenes/ui.js";
class Boot extends Phaser.Scene {
  preload() {
    this.load.on(
      "progress",
      (p) => (document.querySelector("progress").value = p),
    );
    this.load.image("portrait", "./assets/title.png");
    for (const { texture } of maps.values())
      this.load.image(texture, "./assets/" + texture + ".png");
    this.load.image("lucia", "./assets/lucia.png");
  }
  create() {
    if (this.textures.exists("portrait"))
      el("title").style.backgroundImage =
        'linear-gradient(90deg,#07050799,transparent 70%), url("./assets/title.png")';
    el("loading").hidden = true;
    this.scene.start("Title");
  }
}
class Title extends Phaser.Scene {
  constructor() {
    super("Title");
  }
  create() {
    title(this);
  }
}
new Phaser.Game({
  type: Phaser.CANVAS,
  parent: "game",
  backgroundColor: "#090709",
  scale: { mode: Phaser.Scale.RESIZE },
  scene: [Boot, Title, Explore],
});
