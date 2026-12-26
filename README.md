# Sacrament-of-Lucia
A gothic dark fantasy RPG following Lucia, a half-demon nun confronting the seven deadly sins.
Lucia has platinum blonde hair, angel-blue eyes and an all-black outfit. She carries a staff with a silver ring and a blue crystal.

## The Sacrament of Lucia · 0.0.1

Use Node 24. Run `npm ci`, then `npm run dev`. Rotate phones to landscape. Start New Game and explore Saint Gabriel’s Courtyard with WASD, arrows or the lower joystick. Settings can move the joystick to the right and reduce animation.

Save records the current map and position in one browser-local slot. Starting a replacement game, returning to Menu and hiding the page also save. Continue restores valid version 1 data on the same origin. Clearing site data removes progress. With blocked storage the game remains playable for the session.

### Review and deployment

- Run `npm test` for movement, collision and storage checks.
- Run `npm run build` then `npm run preview`. In another terminal run `CHROMIUM=/usr/bin/chromium node tests/browser.js` with the path to Chromium. The smoke test uses port 4173 and writes screenshots to /tmp.
- Select GitHub Actions under repository Settings → Pages. Pull requests build and test. Pushes to main deploy dist with relative asset paths suitable for the repository subdirectory.

### Architecture and scope

Phaser 3 runs the boot, title and exploration scenes. HTML overlays provide accessible native menu controls. Maps supply projected positions and obstacle footprints. The Canvas renderer caches the static floor and depth-sorts moving figures and props. Systems handle input, movement and storage independently. See src/chapters for future integration.

The generated title painting, vector character, stone tiles and simulated torch glows are provisional. No story progression, combat, outfit picker, audio, dynamic shadows or native iOS packaging yet. Collision uses a point at Lucia’s feet with padded obstacles. Browser emulation does not verify Safari, physical device performance or safe areas. The Phaser bundle exceeds Vite’s default chunk warning threshold. The title image loads locally and may take time on mobile networks.
