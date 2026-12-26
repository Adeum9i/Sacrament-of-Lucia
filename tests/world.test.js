import test from "node:test";
import assert from "node:assert/strict";
import { maps, newGame } from "../src/maps/index.js";
import { walkable, move } from "../src/systems/world.js";
import { load, write } from "../src/systems/storage.js";
const map = maps.get("chapel");
test("spawn and edges", () => {
  assert(walkable(map, 0, 0));
  assert(!walkable(map, 900, 500));
  assert(!walkable(map, NaN, 0));
});
test("feet stop at column and cannot tunnel after a long frame", () => {
  const state = { x: 0, y: -96 };
  for (let i = 0; i < 100; i++) move(map, state, 1, 0, 1000);
  assert(state.x > 480 && state.x <= 490);
});
test("diagonal movement is normalized", () => {
  const s = newGame();
  move(map, s, 1, 1, 50);
  assert(Math.abs(Math.hypot(s.x, s.y) - 9.5) < 1e-6);
});
test("save validation and unavailable storage", () => {
  let raw;
  Object.defineProperty(globalThis, "localStorage", {
    configurable: true,
    value: { setItem: (_, v) => (raw = v), getItem: () => raw },
  });
  for (const s of [
    newGame(),
    { ...newGame(), map: "missing" },
    { ...newGame(), version: 2 },
    { ...newGame(), x: 9999 },
  ]) {
    assert(write("save", s));
    assert.deepEqual(
      load(),
      s.version === 1 && s.x === 0 && s.map === "chapel" ? s : null,
    );
  }
  write("save", { version: 1, map: "court", x: 900, y: 10 });
  assert.deepEqual(load(), newGame());
  raw = "{";
  assert.equal(load(), null);
  delete globalThis.localStorage;
  assert.equal(write("save", newGame()), false);
  assert.equal(load(), null);
});
