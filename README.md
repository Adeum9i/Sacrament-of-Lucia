# Sacrament-of-Lucia
A gothic dark fantasy RPG following Lucia, a half-demon nun confronting the seven deadly sins.
Lucia has platinum blonde hair, angel-blue eyes and an all-black outfit. She carries a staff with a silver ring and a blue crystal.

## The Sacrament of Lucia · 0.0.7

Use Node 24. Run `npm ci`, then `npm run dev`. Rotate phones to landscape. New Game plays a 95-second captioned film and leads directly into the chapel. Read and Reduce Motion use the illustrated pages with a keepsake choice. Explore Saint Gabriel’s Chapel with WASD, arrows or the lower joystick. Settings can move the joystick to the right and reduce animation.

Save records any chosen keepsake, letter progress, current map and position in one browser-local slot. Starting a replacement game, returning to Menu and hiding the page also save. Continue restores valid version 1 data on the same origin. Older courtyard saves start at the chapel mosaic. Clearing site data removes progress. With blocked storage the game remains playable for the session.

### Review and deployment

- Run `npm test` for movement, collision and storage checks.
- Run `npm run build` then `npm run preview`. In another terminal run `CHROMIUM=/usr/bin/chromium node tests/browser.js` with the path to Chromium. The smoke test uses port 4173 and writes screenshots to /tmp.
- Select GitHub Actions under repository Settings → Pages. Pull requests build and test. Pushes to main deploy dist with relative asset paths suitable for the repository subdirectory.

### Architecture and scope

Phaser 3 runs the boot, title and exploration scenes. HTML overlays provide accessible native menu controls. The chapel uses a painted backdrop with projected floor boundaries and additive lighting. Systems handle input, movement and storage independently. See src/chapters for future integration.

The generated title painting, three-pose character, chapel painting and simulated candlelight are provisional. Approach the altar to read Isabella’s full letter from Pride. Journal unlocks on first reading. Swipe to scroll and toggle Print for a plain typeface. No combat, outfit picker, audio, physically cast shadows or native iOS packaging yet. Collision uses a point at Lucia’s feet inside the open nave. Browser emulation does not verify Safari, physical device performance or safe areas. The Phaser bundle exceeds Vite’s default chunk warning threshold. The artwork may take time on mobile networks.

### Walking and fast travel

Walk into a gold location marker to cross between scenes. From the chapel mosaic go right to the courtyard, right to the gates and up to Forest Road. Release and drag the stick again after each crossing. The paths work both ways. Forest Road is the current end of the playable route. Each first visit unlocks a destination under Map. Select a visited destination to travel to its central spawn. Arrivals autosave and preserve the journal and keepsake. Existing saves start with the current location discovered.

Run `CHROMIUM=/usr/bin/chromium node tests/travel.js` against the preview on port 4173 to check touch navigation and saved discoveries.
