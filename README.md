# MARTIN – portfolio

Static site, no build step needed to run it: open `index.html`.

## Things to fill in (placeholders from the original)
- `index.html`: resume link, playlist links, project "VIEW" links, "MY CLICKS" link (`href="https://"`).
- Contact form: `action="mailto:"` has no address. Add yours, or point it at a form service (Formspree, Netlify Forms, etc.) – `mailto:` forms are unreliable.
- Meta description says "based in AT" – replace with your location.

## Notes
- `css/bootstrap.custom.min.css` is Bootstrap 5.3.3 trimmed to the classes this page uses.
  If you add new Bootstrap classes to the HTML, regenerate it:
  `npm i bootstrap@5.3.3 purgecss` then
  `npx purgecss --css node_modules/bootstrap/dist/css/bootstrap.min.css --content index.html scripts/main.js --output css/` and rename the output to `bootstrap.custom.min.css`.
- Icons are an inline SVG sprite at the top of `index.html` (from Boxicons 2.1.4). To add one, copy its `<symbol>` from `node_modules/boxicons/svg/` and use `<svg class="icon"><use href="#i-name"/></svg>`.
- Backgrounds (`gray_bg_noise.webp`, `white_grain_bg.webp`) are 512px lossless tiles – lossy compression destroys the grain.
