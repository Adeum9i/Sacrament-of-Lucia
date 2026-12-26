// Coordinates are projected pixels relative to the courtyard center.
export const project = (i, j) => ({ x: (i - j) * 64, y: (i + j) * 32 });
export const maps = new Map([
  [
    "court",
    {
      name: "Saint Gabriel’s Courtyard",
      radius: 12,
      spawn: { x: 0, y: 0 },
      objects: [
        [-3, 0],
        [0, -3],
        [3, 0],
        [0, 3],
        [-6, -6],
        [6, 6],
        [-6, 6],
        [6, -6],
        [0, 8],
        [8, 0],
        [-8, 0],
        [0, -8],
      ].map(([i, j], n) => ({
        ...project(i, j),
        kind: n < 4 ? "torch" : "cross",
        radius: 42,
      })),
    },
  ],
]);
export function newGame(id = "court") {
  return { version: 1, map: id, ...maps.get(id).spawn };
}
