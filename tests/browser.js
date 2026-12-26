import { chromium } from "playwright";
import assert from "node:assert/strict";
const browser = await chromium.launch({ executablePath: process.env.CHROMIUM });
try {
  for (const mobile of [false, true]) {
    const p = await browser.newPage({
      viewport: mobile
        ? { width: 844, height: 390 }
        : { width: 1440, height: 900 },
      hasTouch: mobile,
      isMobile: mobile,
    });
    p.setDefaultTimeout(6000);
    const errors = [];
    p.on("pageerror", (e) => {
      console.error(e);
      errors.push(e);
    });
    await p.goto("http://localhost:4173");
    await p.waitForSelector("#fresh");
    await p.waitForTimeout(650);
    await p.screenshot({ path: "/tmp/title" + mobile + ".png" });
    assert(await p.isDisabled("#resume"));
    await p.click("#settings");
    if (mobile) await p.check("#motion");
    await p.click("#options button");
    await p.click("#fresh");
    if (!mobile) {
      await p.waitForFunction(
        () => document.querySelector("#film").currentTime > 0.15,
      );
      await p.click("#readFilm");
    }
    assert(await p.isHidden("#choices"));
    assert.match(
      await p.innerText("#copy"),
      /Sister Agness.*newborn.*Seraphina/,
    );
    await p.waitForTimeout(460);
    await p.screenshot({ path: "/tmp/baby" + mobile + ".png" });
    await p.click("#next");
    assert.match(await p.innerText("#copy"), /iron cross.*lavender/);
    await p.click("#next");
    assert.match(
      await p.innerText("#copy"),
      /market.*groceries.*on fire.*parents dead/,
    );
    await p.click("#next");
    assert.match(await p.innerText("#copy"), /ran.*monastery/);
    await p.click("#next");
    assert.match(await p.innerText("#copy"), /Sister Agness.*dead/);
    await p.click("#next");
    assert.match(await p.innerText("#copy"), /Seraphina.*letter.*Isabella/);
    await p.click("#next");
    await p.click(mobile ? "[data-token=lavender]" : "[data-token=cross]");
    assert.match(await p.innerText("#copy"), mobile ? /sachet/ : /hammer/);
    for (const match of [
      /demon/,
      /cloister/,
      /rites/,
      /brighter blue/,
      /staff/,
      /hunt/,
    ]) {
      await p.click("#next");
      assert.match(await p.innerText("#copy"), match);
    }
    await p.click("#next");
    await p.waitForSelector("#hud");
    await p.waitForTimeout(400);
    await p.screenshot({ path: "/tmp/game" + mobile + ".png" });
    if (mobile) {
      const c = await p.context().newCDPSession(p);
      const { x, y, width } = await p.locator("#stick").boundingBox();
      const touch = (type, offset) =>
        c.send("Input.dispatchTouchEvent", {
          type,
          touchPoints:
            offset == null
              ? []
              : [{ x: x + width / 2 + offset, y: y + width / 2 }],
        });
      await touch("touchStart", 0);
      await touch("touchMove", 45);
      await p.waitForTimeout(550);
      await touch("touchEnd");
    } else await p.keyboard.press("d", { delay: 550 });
    const read = () => p.evaluate(() => JSON.parse(localStorage["lucia.save"]));
    await p.click("#save");
    const saved = await read();
    assert.equal(saved.keepsake, mobile ? "lavender" : "cross");
    console.log(mobile, saved);
    assert(saved.x > 10);
    await p.click("#exit");
    await p.waitForSelector("#fresh");
    await p.reload();
    await p.click("#resume");
    await p.waitForSelector("#hud");
    await p.click("#save");
    assert.deepEqual(await read(), saved);
    assert.deepEqual(errors, []);
    await p.close();
  }
} finally {
  await browser.close();
}
