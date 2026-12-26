import { chromium } from "playwright";
import assert from "node:assert/strict";
const browser = await chromium.launch({ executablePath: process.env.CHROMIUM });
try {
  const p = await browser.newPage({
    viewport: { width: 844, height: 390 },
    isMobile: true,
    hasTouch: true,
  });
  const errors = [];
  p.on("pageerror", (e) => {
    errors.push(e);
    console.error(e);
  });
  await p.goto("http://localhost:4173");
  await p.evaluate(() =>
    localStorage.setItem(
      "lucia.save",
      JSON.stringify({
        version: 1,
        map: "chapel",
        x: 0,
        y: 0,
        readLetter: true,
        keepsake: "cross",
      }),
    ),
  );
  await p.reload();
  await p.tap("#resume");
  const saved = () => p.evaluate(() => JSON.parse(localStorage["lucia.save"]));
  const arrive = async (id) => {
    await p.waitForFunction(
      (id) => JSON.parse(localStorage["lucia.save"]).map === id,
      id,
      { timeout: 10000 },
    );
    console.log(id);
  };
  await p.tap("#mapButton");
  assert(await p.isDisabled("[data-map=road]"));
  await p.tap("#closeMap");
  const c = await p.context().newCDPSession(p);
  async function walk(x, y, id) {
    const r = await p.locator("#stick").boundingBox();
    const touch = (type, dx, dy) =>
      c.send("Input.dispatchTouchEvent", {
        type,
        touchPoints:
          dx == null
            ? []
            : [{ x: r.x + r.width / 2 + dx, y: r.y + r.width / 2 + dy }],
      });
    await touch("touchStart", 0, 0);
    await touch("touchMove", x * 43, y * 43);
    await arrive(id);
    await touch("touchEnd");
  }
  await walk(1, 0, "cloister");
  await walk(1, 0, "gates");
  await walk(0, -1, "road");
  await p.reload();
  await p.tap("#resume");
  await p.tap("#mapButton");
  assert.equal((await saved()).visited.length, 4);
  await p.tap("[data-map=chapel]");
  await arrive("chapel");
  await p.tap("#mapButton");
  await p.tap("[data-map=road]");
  await arrive("road");
  assert((await saved()).readLetter);
  assert.equal((await saved()).keepsake, "cross");
  assert.deepEqual(errors, []);
} finally {
  await browser.close();
}
