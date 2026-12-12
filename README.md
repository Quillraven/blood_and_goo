# Blood & Goo website

Website of the game Blood & Goo, built with Astro and plain CSS, hosted on GitHub Pages.

```bash
npm install
npm run dev        # http://localhost:4321/blood_and_goo/
npm run build      # type check and build into dist/
npm run minimap    # render the forest map, needs Tiled and the game in ../slime_slayer
```

Texts, numbers and art are placeholders. The pages render only `src/data/*.json` (see `src/data/types.ts`), which a data
export of the game will write.

To publish, set Settings > Pages > Source to "GitHub Actions" and push to `main`.

The font is [Ark Pixel](https://github.com/TakWolf/ark-pixel-font) by TakWolf, SIL Open Font License 1.1
(`public/font/OFL.txt`).
