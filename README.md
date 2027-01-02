# Vengeful Realms — The Tamrielic Chronicle

Serve the repository root with directory indexes enabled and Git LFS media checked out. Use HTTPS for clipboard support. The delivered HTML, CSS and JavaScript run directly on a static host. No build or package installation is required.

## Editing the chronicle

- Edit the homepage and eight section documents in place. Keep their directory URLs and body `data-page` values. Update shared navigation, footer and disclaimer in `sync-layout.mjs`, then run `node sync-layout.mjs` from the repository root. Include the regenerated HTML in the same change. This optional authoring command also updates the ten volumes.
- Each file in `races/books/` contains one book. Keep one `.page-text` per leaf face. Bare links and `?view=book` open the same book. Legacy `?view=read` URLs are normalized in place. Previous and Next, arrows, Page Up and Page Down, and A and D turn pages. Escape or L returns to the library. Long pages can be scrolled within the book.
- Edit milestones and their written statuses in `roadmap/index.html`. The full release date remains undetermined. Keep the six location fragments, descriptions and image sets together in `world/index.html`. Gallery links point to the originals, with compressed previews inside each link.
- Shared design tokens and motion timings live in `style.css`. The global --vr-* settings select Cormorant Garamond for the hero, Cinzel for headings, Almendra for navigation and Spectral for prose. Book interiors use separate font declarations. Ship the local WOFF2 files, font registrations and licenses in `assets/fonts/`, along with the optimized WebPs and reader styles.
- The pine-road poster comes from the opening frame of hero-background.mp4. The hall, hearth, watchtower, solitude-road and harbour stills come from the official trailer at 110, 126, 68, 26 and 54 seconds.

## Progressive enhancement

The poster, invitation and actions are immediately available on every visit. The muted loop pauses offscreen, in a hidden tab and during trailer playback. Manual pause persists through those changes. Reduced motion disables autoplay and decorative movement. The full trailer receives its source only on activation.

Without JavaScript, the native menu, footer, checklist instructions, FAQ disclosures, location articles, original image links, YouTube destination and horizontally snapping book pages remain available. Search, saved progress and animated page controls appear after initialization. The setup checklist stores completed step IDs under `chronicle-setup`. Blocked storage leaves the current visit usable. Legacy homepage fragment redirects require JavaScript.

## Local verification — 2 January 2027

- Checked all nine destinations and the Nord book at 320, 390, 720, 768, 844, 1024, 1440 and 1920 CSS px in headless Chrome, Firefox and Playwright WebKit on Windows. No document overflow detected. Captured desktop and mobile screenshots in Chrome.
- Exercised all ten books with single and double pages, including previous and next, legacy URL normalization and return to the library. All 290 paragraphs and list items matched the source sheets after whitespace normalization.
- Tested keyboard navigation, emulated touch, reduced motion, manual pause, trailer, gallery originals, atlas history and delayed images, both searches, checklist reload, partner copy, old homepage fragments, disabled scripts and blocked storage. Checked rapid page changes after replacing snapshot transitions with an incoming-only fade.
- Checked internal links, JS syntax and Git whitespace. There are no package build, lint or test commands.
- The launcher and rules returned 206 to range requests. Discord, Patreon and YouTube returned 200. ExitLag returned 403 and needs verification in an interactive browser on the deployment network.

These local checks do not establish production performance or accessibility conformance. Real Safari, physical touch devices, native browser zoom and the full launcher installation remain unverified.
