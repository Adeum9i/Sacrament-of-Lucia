import { chromium } from "playwright";
import assert from "node:assert/strict";
const browser = await chromium.launch({ executablePath: process.env.CHROMIUM });
try {
  const p = await browser.newPage({
    viewport: { width: 844, height: 390 },
    isMobile: true,
    hasTouch: true,
  });
  await p.goto("http://localhost:4173");
  await p.tap("#fresh");
  await p.waitForFunction(
    () => document.querySelector("video").currentTime > 0.8,
    null,
    { timeout: 12000 },
  );
  await p.tap("#pauseFilm");
  assert(
    await p
      .locator("video")
      .evaluate((v) => v.paused && Math.abs(v.duration - 80) < 0.3),
  );
  await p.locator("video").evaluate((v) => (v.currentTime = v.duration - 0.8));
  await p.tap("#pauseFilm");
  await p.waitForSelector("#hud", { timeout: 8000 });
  console.log("Opening playback, pause and transition passed");
} finally {
  await browser.close();
}
