import Phaser from "phaser";
export function lucia(scene) {
  const texture = scene.textures.get("lucia");
  // Each pose has a different cape width. Anchor to her feet.
  const poses = [
    [16, 414, 244, 359],
    [433, 501, 773, 856],
    [934, 602, 1315, 1446],
  ];
  poses.forEach(([left, width], i) => {
    if (!texture.has("pose" + i))
      texture.add("pose" + i, 0, left, 0, width, 948);
  });
  const shadow = scene.add.ellipse(0, 0, 96, 21, 0x11091b, 0.53);
  const body = scene.add.image(0, 0, "lucia", "pose0").setScale(0.174);
  const aura = scene.add.graphics();
  for (let r = 15; r > 0; r -= 3)
    aura.fillStyle(0x409bff, 0.067).fillCircle(0, 0, r);
  aura.setBlendMode(Phaser.BlendModes.ADD);
  const gem = scene.add
    .circle(0, 0, 3.4, 0x91e4ff, 0.85)
    .setBlendMode(Phaser.BlendModes.ADD);
  const hero = scene.add.container(0, 0, [shadow, aura, body, gem]);
  let phase = 0;
  hero.step = (dx, dy, still) => {
    const distance = Math.hypot(dx, dy);
    phase = distance ? phase + distance : 0;
    const index = still ? 0 : [0, 1, 0, 2][Math.floor(phase / 24) % 4];
    const [left, width, center, staff] = poses[index];
    if (dx) hero.scaleX = Math.sign(dx);
    body.setFrame("pose" + index).setOrigin((center - left) / width, 925 / 948);
    aura.setPosition((staff - center) * body.scaleX, -142);
    gem.setPosition(aura.x, aura.y);
    aura.alpha = still ? 0.8 : 0.8 + 0.2 * Math.sin(scene.time.now / 440);
    gem.alpha = aura.alpha;
    shadow.x = hero.x * 0.025 * hero.scaleX;
    shadow.scaleX = 1 + Math.abs(hero.x) / 1300;
  };
  hero.step(0, 0, true);
  return hero;
}
