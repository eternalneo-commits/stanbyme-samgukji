# Design

## Overview

`삼국지: 지혜의 서(書)` is a static web game built with HTML, CSS, and JavaScript. `index.html` defines the screens and loads the stylesheets and scripts; the browser runs the game logic. No build framework, server API, or database integration is evident in the repository.

## Architecture

- `index.html` contains the DOM for the lobby, map, story, battle, and other game views, and defines stylesheet and script loading order.
- `css/style.css` provides the layout, themes, and responsive styling.
- `js/` contains the game's data and behavior as plain JavaScript files. The scripts rely on the order in which `index.html` loads them.
  - `data.js`, `campaign_data.js`, `idioms_100.js`, and `stories_ext.js` provide character, region, campaign, idiom, and story data.
  - `app.js` handles view transitions, saved state, battles, and major UI behavior.
  - `campaign_engine.js` and `chapter1.js` implement campaign and Chapter 1 progression.
  - `audio.js` implements sound effects and background music with the Web Audio API.
- Game progress is stored in browser `localStorage`. Up to five player profiles are supported, and the code migrates the previous single-save format to the profile format.
- Fonts are loaded from Google Fonts, so font loading may require network access.

## Main directories and files

- `assets/`: JPG backgrounds, map, character portraits, and cards in the ink-and-gold style.
- `assets_webtoon/`: Webtoon-style images with filenames corresponding to those in `assets/`. The selected art style switches image paths between the directories.
- `src/`: Not present in the repository snapshot. Whether a separate source directory is needed is [확인 필요].
- `icons/`: Not present in the repository snapshot. The browser icon is an SVG data URI in `index.html`.
- `.wrangler/cache/pages.json`: Appears to be Cloudflare Wrangler cache metadata and records the project name. A deployment configuration file was not found.
- `_headers`: Defines Referrer-Policy, X-Content-Type-Options, and Cache-Control response headers.

## Caching and Service Worker

No Service Worker registration or Cache API usage was found. The current implementation therefore does not appear to provide offline caching or an app-shell update strategy.

`_headers` sets `Cache-Control: public, max-age=300`. CSS and JavaScript URLs include a `?v=4.4` query string for versioned cache invalidation. Whether image assets should use the same versioning convention is [확인 필요]. Before deployment, verify that the hosting platform applies `_headers` as response headers.

## webOS / StanbyME considerations

- `app.js` handles remote-control Back input. It recognizes key code `461`, Escape, GoBack, BrowserBack, and related keys, then closes a modal or navigates back through the game views as appropriate.
- On app exit, the code tries to post a `STANBYME_EXIT` message to a parent window, then calls `webOSSystem.platformBack()` or `PalmSystem.platformBack()`. Its final fallback is `window.close()`.
- Web Audio unlock is attempted on `pointerdown`, `touchstart`, `click`, and `keydown` to work with browser autoplay restrictions.
- Verify remote-control focus navigation, Back behavior, audio permission, display aspect ratio, and performance on actual devices. No webOS packaging configuration or native app manifest was found in the repository. The intended delivery format and supported OS versions are [확인 필요].
