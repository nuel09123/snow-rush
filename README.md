# Snow Rush

**[Play Snow Rush](https://nuel09123.github.io/snow-rush/)** · [Controls and player guide](docs/guide.md)

Carve through the trees on Aruna Peak, chain a rail slide into a jump, or try to stay ahead of the avalanche. The game runs in a browser on desktop and mobile. Choose Endless, Time Trial, Freestyle, Free Ride or Hardcore.

[![Snow Rush main menu with a skier carving across the slope](docs/menu.jpg)](https://nuel09123.github.io/snow-rush/)

## Run locally

Use Node.js 20 or newer with npm. From the repository root, run

```sh
npm ci
npm start
```

Open [the local game](http://127.0.0.1:4173/). The server watches the JavaScript source. Refresh the browser after editing. For a quick static preview with no build tools, serve the repository root with any local HTTP server.

## Find the code

| Path | Purpose |
| --- | --- |
| [index.html](index.html) | Screen markup, HUD, dialogs and icons |
| [css/](css/) | Game and shop styles in `style.css`, responsive home screen in `summit.css` |
| [js/main.js](js/main.js) | Startup, controls, run lifecycle, audio and HUD |
| [js/menu.js](js/menu.js) | Mode selection, settings and menu snowfall |
| [js/shop.js](js/shop.js) | Shop and Locker screens, item previews and purchases |
| [js/economy.js](js/economy.js) and [js/locker.js](js/locker.js) | Coins, catalog, rarity, equipment and saved items |
| [js/physics.js](js/physics.js) and [js/tricks.js](js/tricks.js) | Movement, jumps, rails and tricks |
| [js/view.js](js/view.js) and [js/lite.js](js/lite.js) | Three.js renderer and Canvas fallback |
| [assets/](assets/) | Skier GLB in `models/`, scenery in `textures/`, UI images in `images/`, sound bank in `audio/` and local fonts in `fonts/` |
| [tests/](tests/) | Node tests for gameplay, saves and 3D poses |
| [scripts/](scripts/) | Build tools and coin economy simulation |
| [dist/game.js](dist/game.js) | Generated browser bundle. Edit the source in `js/` and rebuild. |

## Test and publish

```sh
npm run build
npm test
```

GitHub Pages serves the root of `main`. Commit the rebuilt `dist/game.js` alongside any JavaScript changes. HTML, CSS, `js/offline.js` and assets are served directly. Keep links relative to the project so the game works under `/snow-rush/`. Check the Pages workflow under Actions after pushing.

For a smoke test, start a run, open the Trail Map, preview an outfit and try **How to Play → Play offline**. That button builds a portable HTML copy on demand. Progress lives in local browser storage and is separate for different origins. The download contains the game without the player's saved profile.

## Third-party notices

[Three.js](licenses/three.txt) is distributed under the MIT license. [Barlow Condensed](licenses/barlow-condensed.txt) and [Nunito Sans](licenses/nunito-sans.txt) use the SIL Open Font License.
