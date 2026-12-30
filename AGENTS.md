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

The wallpapers are drawn by `src/assets/design/wallpapers/generate.ts`. The system ships copies of them, in
`packages/scirocco/branding/wallpapers/` of the scirocco repository: update both.
