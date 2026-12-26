export function lucia(scene) {
  const g = scene.add.graphics();
  g.fillStyle(0x000000, 0.55).fillEllipse(0, 0, 51, 16);
  g.fillStyle(0x171222).fillRect(-10, -26, 7, 26).fillRect(4, -26, 7, 26);
  g.fillStyle(0x08080d).fillTriangle(0, -62, -26, -3, 22, -6);
  g.fillStyle(0x34343d).fillTriangle(-5, -51, -23, -7, 2, -15);
  g.fillStyle(0x15151b).fillRect(-8, -44, 18, 27);
  g.fillStyle(0xc8c8cf)
    .fillRect(-9, -31, 20, 3)
    .fillRect(-2, -42, 3, 9)
    .fillRect(-5, -40, 9, 2);
  const angelBlue = 0x61caff;
  g.fillStyle(0x08080e)
    .fillCircle(0, -54, 14)
    .fillTriangle(-13, -57, -21, -26, 4, -49);
  g.fillStyle(0xf2bc99).fillEllipse(4, -51, 16, 17);
  g.fillStyle(0x111119).fillTriangle(-11, -59, 13, -63, -6, -48);
  g.fillStyle(0x323342).fillTriangle(-11, -59, -2, -66, -7, -60);
  for (const x of [2, 10]) {
    g.fillStyle(0x10182f).fillCircle(x, -52, 2.4);
    g.fillStyle(angelBlue).fillCircle(x, -52, 1.7);
  }
  // Silver ring and suspended crystal on Lucia's staff.
  g.fillStyle(0x111119).fillRect(22, -66, 4, 66).fillRect(8, -39, 17, 7);
  g.fillStyle(0xc8c8cf).fillRect(22, -66, 1, 66).fillRect(21, -65, 6, 3);
  g.fillStyle(0x308aff, 0.22).fillCircle(24, -74, 13);
  g.lineStyle(2, 0xc8c8cf).strokeCircle(24, -74, 8);
  g.fillStyle(angelBlue)
    .fillTriangle(24, -81, 20, -74, 28, -74)
    .fillTriangle(24, -67, 20, -74, 28, -74);
  g.fillStyle(0xe1faff).fillEllipse(24, -74, 2, 8);
  return g;
}
