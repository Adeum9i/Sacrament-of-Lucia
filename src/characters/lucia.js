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
  g.fillStyle(0xe3d5c8)
    .fillCircle(0, -54, 14)
    .fillTriangle(-13, -57, -18, -30, 0, -48);
  g.fillStyle(0xf2bc99).fillEllipse(4, -51, 16, 17);
  g.fillStyle(0xfff1db).fillTriangle(-11, -59, 13, -63, -6, -48);
  g.fillStyle(0x371627).fillCircle(2, -52, 1.6).fillCircle(10, -52, 1.5);
  return g;
}
