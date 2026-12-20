# Scirocco website

Website of [Scirocco](https://github.com/scirocco-os/scirocco): the landing page and the news, built with Astro as a
static site and deployed to GitHub Pages at [sciroccoos.org](https://sciroccoos.org).

## Development

```sh
pnpm install
pnpm dev
```

| Command        | Action                                   |
| :------------- | :--------------------------------------- |
| `pnpm dev`     | Start the dev server on `localhost:4321` |
| `pnpm build`   | Build the site into `dist/`              |
| `pnpm preview` | Serve the built site                     |
| `pnpm check`   | Type-check with `astro check`            |
| `pnpm lint`    | Lint with oxlint                         |
| `pnpm fmt`     | Format with oxfmt                        |

## Release details

Version, download link and ISO size live in `src/release.ts`: update that file for a new release.

## Licence

The code is released under the [MIT License](LICENSE). The logo and the wallpapers in `src/assets/design/`, and the
images made from them, are released under [CC BY-SA 4.0](src/assets/design/LICENSE).
