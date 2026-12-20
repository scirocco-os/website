# Scirocco website

Website of [Scirocco](https://github.com/scirocco-os/scirocco): the landing page, the news, the manifesto and the
design page, built with Astro as a static site and deployed to GitHub Pages at [sciroccoos.org](https://sciroccoos.org).

## Development

```sh
pnpm install
pnpm dev
```

| Command           | Action                                   |
| :---------------- | :--------------------------------------- |
| `pnpm dev`        | Start the dev server on `localhost:4321` |
| `pnpm build`      | Build the site into `dist/`              |
| `pnpm preview`    | Serve the built site                     |
| `pnpm check`      | Type-check with `astro check`            |
| `pnpm lint`       | Lint with oxlint                         |
| `pnpm fmt`        | Format with oxfmt                        |
| `pnpm wallpapers` | Regenerate the wallpaper SVGs            |

## Release details

`src/release.ts` holds the current release: the series and its codename, the version, the stage while the series is
in alpha or beta (it shows the notice above the header), whether the download is available, the ISO link, its size
and its SHA-256. Update that file for a new release.

## Where things are

- `src/pages`: the pages. Markdown pages, such as `manifesto.md` and `design/guidelines.md`, are rendered by JAAMD.
- `src/pages/design/`: the design page, its guidelines and the endpoint that serves the logo and the wallpapers as SVG
  and PNG.
- `src/assets/design/`: the logo, the wallpapers with their generator, and the source of the social preview.
- `news/`: the news posts, built by [JAAB](https://docs.jaamd.org/jaab).

## Licence

The code is released under the [MIT License](LICENSE). The logo and the wallpapers in `src/assets/design/`, and the
images made from them, are released under [CC BY-SA 4.0](src/assets/design/LICENSE).
