import { project } from "./index.js";
export function render(scene, map, reduced) {
  const size = map.radius * 128 + 128;
  const key = "ground-" + scene.state.map;
  if (!scene.textures.exists(key)) {
    const floor = scene.add.graphics().translateCanvas(size / 2, size / 4);
    for (let i = -map.radius; i <= map.radius; i++)
      for (let j = -map.radius; j <= map.radius; j++) {
        const { x, y } = project(i, j);
        const edge = Math.max(Math.abs(i), Math.abs(j)) === map.radius;
        const color = edge
          ? 0x25212c
          : i === 0 || j === 0
            ? 0x553039
            : [0x373443, 0x3d3947, 0x423e49][
                Math.abs(i * 13 + j * 7 + i * j) % 3
              ];
        const points = [
          { x, y: y - 31 },
          { x: x + 63, y },
          { x, y: y + 31 },
          { x: x - 63, y },
        ];
        floor
          .fillStyle(color)
          .fillPoints(points, true)
          .lineStyle(1, 0xbbab94, 0.24)
          .strokePoints(points, true);
        if (edge) floor.fillStyle(0xba936b).fillCircle(x, y, 3);
      }
    for (const r of [192, 202, 220])
      floor.lineStyle(2, 0xc79563, 0.65).strokeEllipse(0, 0, r, r / 2);
    floor.generateTexture(key, size, size / 2);
    floor.destroy();
  }
  scene.add.image(0, 0, key).setDepth(-10000);
  for (const { x, y, kind } of map.objects) {
    const g = scene.add.graphics({ x, y }).setDepth(y);
    g.fillStyle(0x090812, 0.5).fillEllipse(0, 0, 90, 38);
    for (let k = 0; k < 3; k++) {
      g.fillStyle(0x1c1720).fillEllipse(0, -6 * k, 74 - k * 12, 32 - k * 5);
      g.fillStyle(0x625865).fillEllipse(0, -6 * k - 5, 74 - k * 12, 32 - k * 5);
    }
    g.fillStyle(0x272130).fillRect(-13, -90, 26, 74).fillRect(-26, -90, 52, 10);
    g.fillStyle(0x86716a).fillRect(-12, -80, 6, 62);
    if (kind === "cross") {
      g.fillStyle(0x514958)
        .fillRect(-6, -153, 12, 67)
        .fillRect(-24, -135, 48, 10);
      continue;
    }
    const glow = scene.add.graphics({ x, y: y - 98 }).setDepth(y + 1);
    for (let r = 150; r > 0; r -= 5)
      glow.fillStyle(0xff6a17, 0.024).fillCircle(0, 0, r);
    glow
      .fillStyle(0xff8824)
      .fillTriangle(-16, 6, 14, 6, 4, -34)
      .fillStyle(0xffefaa)
      .fillEllipse(0, 0, 14, 23);
    if (!reduced)
      scene.tweens.add({
        targets: glow,
        scaleY: 0.82,
        alpha: 0.76,
        duration: 230,
        yoyo: true,
        repeat: -1,
      });
  }
}
