# Tiny Captain site

The marketing site for [Tiny Captain](https://store.steampowered.com/app/5156160/Tiny_Captain/), live at [mitchellferreira.au](https://mitchellferreira.au). Built with React, TypeScript, Vite, and React Router.

## Adding screenshots

Export the screenshot as a 1920x1080 PNG into `src/assets/images`, then run `npm run images`. This converts it to WebP, creates the 960px-wide copy for small screens, and deletes the PNG. Then add it to `SCREENSHOTS` in `src/assets.ts`.

## Building

`npm run build` type-checks, builds the site, and pre-renders each page into its own HTML file (`scripts/postbuild.mjs`), so the content is there before JavaScript runs.
