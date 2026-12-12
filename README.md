# Blood & Goo website

Website of the game Blood & Goo, built with Astro and plain CSS, hosted on GitHub Pages.

```bash
npm install
npm run export     # data and art of the game into src/generated
npm run minimap    # forest map, needs Tiled
npm run demo       # web build of the game into public/game
npm run dev        # http://localhost:4321/blood_and_goo/
npm run build      # type check and build into dist/
```

`export`, `minimap` and `demo` need the game in `../slime_slayer` (or `GAME_DIR`). Without them the pages show the
placeholders of `src/data`, in the shape that the export writes (`src/data/types.ts`).

## Deployment

The site is published by hand: run "Deploy" in the Actions tab (or `gh workflow run deploy.yml`). It takes the current
`main` of the game. A push here does not deploy.

`.github/workflows/deploy.yml` needs the secret `GAME_DEPLOY_KEY`, the private half of an SSH key that is a read-only
deploy key of the game's repository. Nothing exported from the game is committed here.

The font is [Ark Pixel](https://github.com/TakWolf/ark-pixel-font) by TakWolf, SIL Open Font License 1.1
(`public/font/OFL.txt`).
