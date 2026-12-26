import test from "node:test";
import assert from "node:assert/strict";
import { maps, newGame } from "../src/maps/index.js";
import { discoveries, destination, nearbyExit } from "../src/systems/travel.js";
test("every marked path has a safe arrival and return route", () => {
  for (const [id, map] of maps) {
    const state = newGame(id);
    assert(map.contains(state.x, state.y));
    assert(!nearbyExit(state));
    for (const exit of map.exits) {
      assert(map.contains(exit.x, exit.y));
      const arrival = destination(
        { ...state, x: exit.x, y: exit.y },
        exit.to,
        true,
      );
      const target = maps.get(exit.to);
      assert(target.contains(arrival.x, arrival.y));
      assert(!nearbyExit(arrival));
      assert(target.exits.some((e) => e.to === id));
      assert.equal(destination(arrival, id).map, id);
    }
  }
});
test("legacy and invalid discovery lists never expose unknown routes", () => {
  const state = newGame();
  assert.deepEqual(discoveries({ ...state, visited: ["missing", "chapel"] }), [
    "chapel",
  ]);
  assert.equal(destination(state, "road"), null);
  assert.equal(destination(state, "road", true), null);
  assert.equal(destination(state, "cloister", true), null);
});
