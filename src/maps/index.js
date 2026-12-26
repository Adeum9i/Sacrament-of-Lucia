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
export const maps = new Map([["chapel", chapel]]);
export function newGame(id = "chapel") {
  return { version: 1, map: id, ...maps.get(id).spawn };
}
