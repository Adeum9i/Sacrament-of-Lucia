import { maps } from "./index.js";
import Phaser from "phaser";
function lightTexture(scene) {
  if (scene.textures.exists("light")) return;
  const texture = scene.textures.createCanvas("light", 128, 128);
  const ctx = texture.context;
  const gradient = ctx.createRadialGradient(64, 64, 0, 64, 64, 64);
  gradient.addColorStop(0, "#fff8d8");
  gradient.addColorStop(0.22, "#ffac4699");
  gradient.addColorStop(1, "#ff621000");
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, 128, 128);
  texture.refresh();
}
export function render(scene, map, reduced) {
  lightTexture(scene);
  const { x, y } = map.bounds;
  scene.add.image(x, y, map.texture).setOrigin(0);
  const lights = map.lights ?? [
    [618, 188, 100],
    [378, 354, 143],
    [303, 400, 106],
    [614, 280, 108],
    [713, 254, 125],
    [94, 675, 174],
    [445, 264, 90],
    [133, 520, 80],
    [644, 234, 92],
  ];
  for (const [u, v, size] of lights) {
    for (const at of [u, 1536 - u]) {
      const flame = scene.add
        .image(x + at, y + v, "light")
        .setDisplaySize(size, size)
        .setBlendMode(Phaser.BlendModes.ADD)
        .setAlpha(0.36);
      if (!reduced)
        scene.tweens.add({
          targets: flame,
          alpha: 0.13,
          duration: 130 + Math.random() * 230,
          yoyo: true,
          repeat: -1,
          ease: "Sine.inOut",
        });
    }
  }
  for (const exit of map.exits) {
    const marker = scene.add
      .ellipse(exit.x, exit.y, 148, 56, 0x301509, 0.65)
      .setStrokeStyle(3, 0xf7c877);
    scene.add
      .text(exit.x, exit.y, exit.arrow + " " + maps.get(exit.to).label, {
        font: "bold 22px Georgia",
        color: "#ffe0a1",
        stroke: "#200e08",
        strokeThickness: 5,
      })
      .setOrigin(0.5);
    if (!reduced)
      scene.tweens.add({
        targets: marker,
        alpha: 0.55,
        duration: 950,
        yoyo: true,
        repeat: -1,
      });
  }
  if (reduced) return;
  // Slow incense and drifting gold dust in the window light.
  for (let i = 0; i < 8; i++) {
    const mist = scene.add
      .image(-750 + i * 182, -215 + Math.random() * 345, "light")
      .setDisplaySize(490, 95)
      .setAlpha(0.055);
    scene.tweens.add({
      targets: mist,
      x: mist.x + 155,
      y: mist.y - 49,
      alpha: 0.01,
      duration: 6200 + Math.random() * 4500,
      ease: "Sine.inOut",
      yoyo: true,
      repeat: -1,
    });
  }
  scene.add.particles(0, 0, "light", {
    x: { min: -700, max: 700 },
    y: { min: -420, max: 380 },
    speedY: { min: -42, max: -12 },
    speedX: { min: -12, max: 18 },
    scale: { start: 0.065, end: 0 },
    alpha: { start: 0.85, end: 0 },
    lifespan: 4800,
    frequency: 67,
    blendMode: "ADD",
    advance: 3500,
  });
}
