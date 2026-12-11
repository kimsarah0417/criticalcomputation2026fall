# Sarah Kim — CC Portfolio

## Upload
Unzip this folder. Upload the contents, including `index.html`, `projects/`, and `libraries/`, to the root of your own GitHub repository. Settings → Pages → Deploy from a branch → main → / (root) → Save. No npm or build step.

## Seven original sketches
1. Sunset — Locating Place / Space
2. Face Generator
3. Crip Time — Experimental Clock
4. Exquisite Corpse
5. Optical Illusion
6. Phone and Sleep — Data Portrait
7. PIXELATED — Origin Stories

The project folders contain the originals supplied in Sarah_Kim_github.zip. Two HTML filenames and two stylesheet filenames were standardized; relative paths and p5 script references were corrected. The provided p5.js 2.3.1 and 2.3.4 copies are shared in libraries/; unused p5.sound CDN imports removed. The parent site uses local HTML iframes, not the p5 Editor. Each project signals its first rendered frame to the parent. No original sketch algorithm was replaced. The source folder names and assignment titles are matched by the apparent subject and course order; confirm these titles before submission.

## Interaction
Desktop: draw a rectangle in empty home space. Mobile: tap empty home space. Maximum three previews; close with ×. The name responds to touch or mouse. No visible drag instructions, + Work or Clear buttons. Questions only appear during loading.

## External dependencies and limitations
PIXELATED reads dialogue from the original public Google Sheets CSV URL; it needs a working internet connection and public sheet permissions. Its camera ending needs browser permission. The sheet could not be fetched in the test environment, so the complete game was not verified. Phone and Sleep includes the original CSV; verify that you want the data public. The main site uses Google Sans from Google Fonts with a system fallback. Use HTTP (VS Code Live Server) rather than file:// for CSV loading.

## Code / credits
`projects.js`: list of titles, paths and canvas sizes. `home.js`: pointer position, rectangle and random project. `work.js`: local HTML preview and loading pattern. `main.js`: navigation and name bounce. `style.css`: site layout and typography. `projects/preview-ready.js`: first frame message.

Before submitting, document any AI-assisted code, model, scope and conversation link, and any referenced tutorial or collaborator credits required by your course. Review your public email, source data and assets.

## Validation performed
JavaScript syntax and all local HTML script/stylesheet paths checked. All seven entries point to files in this archive. Chromium navigation was blocked by the test environment, so actual sketch rendering, mouse/touch behavior and published GitHub Pages have not been verified in this version.
