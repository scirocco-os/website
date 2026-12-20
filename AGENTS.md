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

The news pages are built by JAAB: its documentation ships in `node_modules/@jaamd/jaab/docs/`.

## Design

The design section of the site is in `src/pages/design/`: the page with the downloads, the guidelines
(`guidelines.md`, the logo, colours, type and wallpapers) and the endpoint that serves the files as SVG and PNG. The
files themselves are in `src/assets/design/`. Read the guidelines before changing how the site looks, and update them
when a design decision changes.

## Writing

- English, plain and short. Say what something is, not how great it is.
- Product names as their projects write them: Debian 13 stable, Niri, Dux Shell.
- Wherever Debian is named prominently: "Not affiliated with the Debian Project. Debian is a registered trademark of
  Software in the Public Interest, Inc."
- The codename belongs to the series: Scirocco 13 “Torre Pali”, or a final version (Scirocco 13.0 “Torre Pali”), never
  a pre-release (Scirocco 13.0 Alpha 3).
