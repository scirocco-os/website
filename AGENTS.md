## Development

When starting the dev server, use background mode:

```
astro dev --background
```

Manage the background server with `astro dev stop`, `astro dev status`, and `astro dev logs`.

## Documentation

Full documentation: https://docs.astro.build

Consult these guides before working on related tasks:

- [Adding pages, dynamic routes, or middleware](https://docs.astro.build/en/guides/routing/)
- [Working with Astro components](https://docs.astro.build/en/basics/astro-components/)
- [Adding or managing content](https://docs.astro.build/en/guides/content-collections/)
- [Adding styles or using Tailwind](https://docs.astro.build/en/guides/styling/)
- [Using custom fonts](https://docs.astro.build/en/guides/fonts/)

The news pages, in `src/pages/news/`, take their content from `@jaamd/site`: its documentation ships in
`node_modules/@jaamd/site/docs/`.

## Design

The design section of the site is in `src/pages/design/`: the page with the downloads, the guidelines
(`guidelines.md`, the logo, colours, type and wallpapers) and the endpoint that serves the files as SVG and PNG. The
files themselves are in `src/assets/design/`. Read the guidelines before changing how the site looks, and update them
when a design decision changes.

The wallpapers are drawn by `scripts/wallpapers/`, one module each: `pnpm wallpapers` writes them in
`src/assets/design/wallpapers/`. The system ships copies of them, in `packages/scirocco/branding/wallpapers/` of the
scirocco repository: update both.

## Structure

Each page answers one question. A new text goes where its question is, the other pages link to it:

- Home: what Scirocco is and where to download it.
- About: what it is made of.
- Manifesto: why it exists.
- User guide: how to do things, fixes included.
- News: what changes.

There are four kinds of page, and a new one takes one of them:

- Showcase, sections with the title on top: home and design, with `ui/Section.astro`.
- Reading, the title beside the text: `layouts/Markdown.astro`. `next` in the frontmatter adds the closing links.
- Consultation, with topics and search at the side: `layouts/Guide.astro`.
- Article: `pages/news/[...slug].astro`.

Every page is inside `layouts/Base.astro`. The components of one page are in the folder with its name: `home/`, `guide/`
and `design/`. The header, the footer and what they contain are in `site/`, the elements several pages share in `ui/`.

Shared rules:

- Buttons are `ui/Button.astro` (`lg` in the hero and for the ISO, `md` everywhere else, `sm` for groups of downloads) and
  `ui/IconButton.astro`. One `primary` per group.
- What opens over the page on phones uses `phone-panel` and `lib/panels.ts`, what opens inside it `ui/Disclosure.astro`.
- Pictures of the desktop that follow the theme are `ui/Screenshot.astro`.
- `page-body` sets the space above and below the content, `max-w-reading` the width of running text. The line before the
  footer is the footer's own.
- The version, as in the tag, is written only in `lib/release.ts`, next to the size and the checksum of each ISO.
- One name for each thing: "User guide", "Report a problem", "GitHub" for the repository.
- Links to Debian, Niri and Dux Labs go to their websites, not to their repositories.
- The headings of the guide are addresses: the ISO opens `/guide/#in-a-virtual-machine`. Do not rename them lightly.
- Screenshots never show this website, which changes more often than they do.
