import { chromium } from "playwright";
import assert from "node:assert/strict";

const browser = await chromium.launch({ executablePath: process.env.CHROMIUM });
try {
  const page = await browser.newPage({
    viewport: { width: 844, height: 390 },
    hasTouch: true,
    isMobile: true,
  });
  // Identify the backdrop and character by their source frame dimensions.
  await page.addInitScript(() => {
    const proto = CanvasRenderingContext2D.prototype;
    const draw = proto.drawImage;
    proto.drawImage = function (source, ...args) {
      if (this.canvas.isConnected && source.width === 1536 && args[2] === 1536)
        window.topLayer = "floor";
      if (this.canvas.isConnected && source.width === 1536 && args[3] === 948)
        window.topLayer = "Lucia";
      return draw.call(this, source, ...args);
    };
  });
  await page.goto("http://localhost:4173");
  await page.click("#fresh");
  await page.click("#skip");
  await page.click("[data-token=cross]");
  await page.click("#skip");
  await page.waitForSelector("#hud");
  await page.waitForTimeout(500);
  for (const key of ["w", "s"]) {
    await page.keyboard.press(key, { delay: key === "w" ? 1000 : 1700 });
    await page.click("#save");
    const [y, layer] = await page.evaluate(() => [
      JSON.parse(localStorage["lucia.save"]).y,
      window.topLayer,
    ]);
    console.log({ y, layer });
    assert(key === "w" ? y < 0 : y > 0);
    assert.equal(layer, "Lucia");
    if (key === "w") {
      await page.click("#inspect");
      assert.match(await page.innerText("#message"), /river/);
      await page.click("#letter button");
    }
  }
  await page.reload();
  await page.click("#resume");
  await page.waitForSelector("#hud");
  assert.match(await page.innerText("#objective"), /bell tower/);
} finally {
  await browser.close();
}
