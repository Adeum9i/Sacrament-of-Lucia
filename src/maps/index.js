// Projected pixels relative to the mosaic. The aisle widens past the columns.
const chapel = {
  name: "Saint Gabriel’s Chapel",
  texture: "chapel",
  bounds: { x: -768, y: -620, width: 1536, height: 1024 },
  spawn: { x: 0, y: 0 },
  contains(x, y) {
    const halfWidth = Math.min(568, 420 + Math.max(0, y + 155) * 1.18);
    return y >= -160 && y <= 340 && Math.abs(x) <= halfWidth;
  },
};
export function newGame(id = "chapel") {
  return { version: 1, map: id, ...maps.get(id).spawn };
}

function location(texture, name, label, pin, exits, contains, lights = []) {
  return {
    texture,
    name,
    label,
    pin,
    exits,
    contains,
    lights,
    bounds: chapel.bounds,
    spawn: { x: 0, y: 0 },
  };
}
// Exit centers and arrival points are separate so returning never triggers a loop.
export const maps = new Map([
  [
    "chapel",
    {
      ...chapel,
      label: "Chapel",
      pin: [15, 49],
      exits: [{ to: "cloister", x: 515, y: 0, arrow: "→", arrival: [-325, 0] }],
    },
  ],
  [
    "cloister",
    location(
      "cloister",
      "Monastery Courtyard",
      "Courtyard",
      [37, 78],
      [
        { to: "chapel", x: -550, y: 0, arrow: "←", arrival: [315, 0] },
        { to: "gates", x: 550, y: 0, arrow: "→", arrival: [0, 130] },
      ],
      (x, y) => Math.abs(x) <= 635 && y >= -192 && y <= 330,
      [
        [100, 205, 182],
        [197, 268, 100],
        [325, 271, 87],
      ],
    ),
  ],
  [
    "gates",
    location(
      "gates",
      "Monastery Gates",
      "Gates",
      [62, 51],
      [
        { to: "cloister", x: 0, y: 300, arrow: "↓", arrival: [325, 0] },
        { to: "road", x: 0, y: -175, arrow: "↑", arrival: [0, 135] },
      ],
      (x, y) =>
        Math.abs(x) <= 580 &&
        y <= 340 &&
        y >= (Math.abs(x) < 195 ? -220 : -145),
      [[500, 254, 175]],
    ),
  ],
  [
    "road",
    location(
      "road",
      "Forest Road",
      "Forest Road",
      [85, 73],
      [{ to: "gates", x: 0, y: 300, arrow: "↓", arrival: [0, -25] }],
      (x, y) => Math.abs(x) <= 580 && y <= 340 && y >= -175,
      [[227, 298, 118]],
    ),
  ],
]);
