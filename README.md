<h1 align="center">
  <a href="https://quillraven.github.io/blood_and_goo/"><img alt="Blood &amp; Goo" src="https://quillraven.github.io/blood_and_goo/game/assets/graphic/banner.png" width="510"></a>
</h1>

<p align="center">
  <em>The website of a small retro action game: hunt slimes of increasing rarity and make it back home alive.</em>
</p>

<p align="center">
  <a href="https://quillraven.github.io/blood_and_goo/"><img alt="Website" src="https://img.shields.io/badge/website-play%20the%20demo-51a878?style=for-the-badge"></a>
  <a href="https://github.com/Quillraven/blood_and_goo/actions/workflows/deploy.yml"><img alt="Deploy" src="https://img.shields.io/github/actions/workflow/status/Quillraven/blood_and_goo/deploy.yml?style=for-the-badge&label=deploy"></a>
  <img alt="Astro" src="https://img.shields.io/badge/Astro-7-BC52EE?style=for-the-badge&logo=astro&logoColor=white">
</p>

---

> *8 months ago...*
>
> We moved into the forest because of the slimes, to study them up close. She was a gifted alchemist. I was just a
> beginner, and not a very skilled one. **I was too late.**
>
> All she left me was her pendant ... and her notebook. On every page, the same name was circled:
> *"The mother of all slimes. Every slime is born of her goo, and her goo can transmute anything."*
>
> Below it, underlined:
>
> <h3 align="center"><ins>Even death?</ins></h3>
>
> Somewhere in this forest, the mother is hiding. So I hunt her children, harder than ever. Until she comes for me.

## 📖 What's inside

| Page          | What you find                                                         |
|---------------|-----------------------------------------------------------------------|
| **Home**      | The story, the goal and a way into every book                         |
| **Play**      | The browser demo (six hunts), also in fullscreen                      |
| **Bestiary**  | Every slime with its stats, abilities and drops                       |
| **Items**     | Ingredients and the equipment you craft from them, with their recipes |
| **Forest**    | The map of the hunting grounds                                        |
| **Spirits**   | The four companions that fight at your side                           |
| **Abilities** | The skills you spend your XP on                                       |

All data and art come straight from the game, so balance changes and new content arrive without touching the site.

## 🛠️ Development

Built with [Astro](https://astro.build/) and plain CSS, hosted on GitHub Pages.

```bash
npm install
npm run export     # data and art of the game into src/generated
npm run minimap    # forest map, needs Tiled
npm run demo       # web build of the game into public/game
npm run dev        # http://localhost:4321/blood_and_goo/
npm run build      # type check and build into dist/
```

> [!NOTE]
> `export`, `minimap` and `demo` need the game in `../slime_slayer` (or `GAME_DIR`). Without them the pages show the
> placeholders of `src/data`, in the shape that the export writes (`src/data/types.ts`).

## 🚀 Deployment

The site is published by hand: run **Deploy** in the Actions tab (or `gh workflow run deploy.yml`). It takes the current
`main` of the game. A push here does not deploy.

`.github/workflows/deploy.yml` needs the secret `GAME_DEPLOY_KEY`, the private half of an SSH key that is a read-only
deploy key of the game's repository. Nothing exported from the game is committed here.

## 🙏 Credits

The font is [Ark Pixel](https://github.com/TakWolf/ark-pixel-font) by TakWolf, SIL Open Font License 1.1
(`public/font/OFL.txt`).
