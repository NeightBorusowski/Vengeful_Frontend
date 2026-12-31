# Vengeful Realms — The Tamrielic Chronicle

This is a static site. Serve the repository root with directory indexes enabled and Git LFS videos checked out. There is no compilation step or package installation. Use HTTPS for clipboard support.

## Editing the chronicle

- The homepage and eight section directories each contain a standalone HTML document. Shared navigation, footer, legacy homepage fragment handling and interactions live in `script.js`. Each page identifies itself with `data-page`.
- Edit development information in the `phases` array in `script.js`. Each entry holds the published status, title and details. The final release date remains undetermined.
- The world selector uses fragment links, hold descriptions and existing screenshots in `world/index.html`. The gallery links compressed previews to full-resolution originals.
- The ten documents under `races/books/` retain their original sheet data. The default reading edition uses those sheets for contents and progress. Append `?view=book` to access the animated edition.
- `style.css` defines the palette, spacing and type hierarchy. Cinzel Decorative is reserved for display headings, Cinzel for labels, Cormorant Garamond for editorial type and Source Sans 3 for body copy. Local font licenses are in `assets/fonts/`.
- The opening sequence runs once per browser session. Skip it with the button or a keystroke. Reduced motion disables the sequence and automatic video playback. The optional setup checklist stores only completed step IDs in local storage.

## Verification

Check each navigation link at 390, 768, 1440 and 1920 CSS pixels. Use a fresh tab to check the opening and skip behavior. Repeat with reduced motion. Check the full trailer, all gallery images and arrow keys, world selector, filters, checklist after reload, partner code and both book views.

The local Chrome checks do not establish cross-browser compatibility or formal accessibility conformance. At review time the Discord invite and player rules responded, but the launcher API timed out. Its original download URL is preserved. Verify availability from the deployment network before release.
