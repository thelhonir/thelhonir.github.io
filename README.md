# thelhonir.dev

The page of Thelhonir's games, served by GitHub Pages from `main`. Plain HTML and CSS, nothing to build. `face.js` has the moods of the face: the order and how long each lasts (`acts`), and the clock of the rainbow. `line.js` draws the line on the left that follows the scroll. `snap.js` makes one move of the wheel go to the next section.

- `assets/logo/`: the logo as SVG and PNG (horizontal, stacked, face alone, name alone, icon; "-light" is for dark backgrounds).
- Fonts: Share Tech Mono (SIL OFL), Kremlin Kommisar (GPL) for the name of Objekt-418. Licences next to them.

Setup: Settings > Pages > Deploy from a branch > `main`, `/ (root)`. DNS of thelhonir.dev: A records for `@` to 185.199.108.153, 185.199.109.153,
185.199.110.153 and 185.199.111.153, and a CNAME for `www` to thelhonir.github.io. Keep the MX records: they carry the support mail.

After changing `style.css`, `face.js`, `line.js` or `snap.js`, raise the `?v=` number next to it in `index.html`, or browsers can keep the old file for a while.
