# Mohamed Zaky Ghozl, personal website

A static site with no build step. Open `index.html` or serve the folder with GitHub Pages.

## Structure
- `index.html`: all sections (intro, Nature Eye Labs, Qubeterra, World Internet Conference, ITU GCYLP, World Youth Development Forum, workshop, places, contact)
- `assets/css/site.css`: base styles; `assets/css/sections.css`: section styles
- `assets/js/hero.js`, `projects.js` (workshop projects and programme data), `sections.js` (nav, video embeds, lightbox), `globe.js` (Three.js globe)
- `assets/img/`: photos by section; `assets/textures/`: Earth textures (NASA Blue Marble and Black Marble)
- `reports/`: one page per impact report, with its text version; `assets/reports/`: report pages as images; `assets/js/flipbook.js` and `assets/css/flipbook.css`: the page-turning viewer
- `sitemap.xml`: pages for search engines, update it when a page is added
- `assets/docs/`: WIC initiative PDF; `assets/video/`: CNC digital-twin clip

## Live site
https://ghozl11.github.io/mohamed.ghozl/

## Deploy
GitHub Pages: Settings, Pages, deploy from branch `main`, folder `/` (root). `.nojekyll` is included.

## Content rules
Evidence over claims: every figure is defined and sourced. No phone number or home address on the public site.
