# Scirocco design

Design guidelines for Scirocco (Debian 13 stable + Niri + Dux Shell) and everything that carries the name: the
system, the website, documentation, artwork.

Assets live next to this file: logos in `logo/`, wallpapers in `wallpapers/`.

## Principles

- Say little. Short sentences, no marketing copy, no superlatives.
- One main action per screen.
- Calm surfaces: no cards, no gradients, no shadows. Structure comes from spacing, type and the occasional thin line.
- Dark by default, light when the system asks for it, and the user can override either.
- Works on a phone first: single column, nothing fixed-width, touch targets at least 44px.

## Name and wordmark

- The name is **Scirocco**, capitalised in running text.
- The wordmark is lowercase: **scirocco**, Outfit 500, letter-spacing -0.02em.
- Beside the icon: icon height 1.5 × wordmark size, 10px gap at 36px / 24px. The pair is a link to the home page and
  never wraps.

## Logo

The logo is a sail boat seen from the side, inside a rounded square tile: mast, sail, yard and hull, one colour each.
The design source calls it *Vela*.

| Part | Dark (Rosé Pine) | Light (Rosé Pine Dawn) |
|---|---|---|
| Tile | base `#191724` | base `#faf4ed` |
| Mast and yard | rose `#ebbcba` | rose `#d7827e` |
| Sail | gold `#f6c177` | gold `#ea9d34` |
| Hull | love `#eb6f92` | love `#b4637a` |

Geometry, on a 120 × 120 grid:

- Tile: full square, corner radius 34 (about 28% of the side).
- Mast: 5 × 60 at x 60, y 34, fully rounded.
- Sail: `M38 44 L98 19 Q102 62 66 88 Q52 66 38 44 Z`.
- Yard: line from (33, 46) to (101, 17), stroke 4, round caps.
- Hull: `M26 92 H98 Q94 104 82 104 H40 Q30 104 26 92 Z`.

### Files

| File | Use |
|---|---|
| `logo/scirocco-icon-dark.svg` | Default icon, favicon, app icon, on dark backgrounds |
| `logo/scirocco-icon-dawn.svg` | Icon on light backgrounds |
| `logo/scirocco-icon-mono.svg` | One-colour icon (`#e0def4` on `#191724`), for monochrome contexts |
| `logo/scirocco-mark-on-dark.svg` | Boat without tile, on dark backgrounds |
| `logo/scirocco-mark-on-light.svg` | Boat without tile, on light backgrounds |

### Rules

- Use the tile icon where a square shape is expected (favicons, avatars, app icons) and the mark without tile on
  photos or backgrounds outside the palette.
- Pick the variant by background: dark files on dark, dawn/light files on light. In code, draw the icon with the
  colour tokens so it follows the theme.
- Keep the colours, proportions and orientation. No outlines, shadows or effects.
- Minimum size 16px for the tile icon, 20px for the mark.

## Colour

The palette is [Rosé Pine](https://rosepinetheme.com) for dark and Rosé Pine Dawn for light. Use the roles below,
not raw values.

| Role | Dark | Light | Rosé Pine name | Used for |
|---|---|---|---|---|
| base | `#191724` | `#faf4ed` | base | Page background, logo tile |
| surface | `#1f1d2e` | `#fffaf3` | surface | Raised areas |
| overlay | `#26233a` | `#f2e9e1` | overlay | Image placeholders, icon tiles, hover backgrounds |
| line | `#393552` | `#dfdad9` | overlay (Moon) / highlight med (Dawn) | Dividers, outlines, link underlines |
| text | `#e0def4` | `#575279` | text | Body and headings |
| muted | `#908caa` | `#797593` | subtle | Secondary text, idle icons |
| gold | `#f6c177` | `#ea9d34` | gold | Primary action, Debian accent, sail |
| rose | `#ebbcba` | `#d7827e` | rose | Niri accent, mast and yard |
| love | `#eb6f92` | `#b4637a` | love | Dux Shell accent, hull |

- Text on gold is always `#191724`, in both themes.
- Gold is reserved for the primary action. Secondary actions are outlined with `line`.
- Each component of the system has its accent: Debian gold, Niri rose, Dux Shell love. Keep the mapping
  wherever the three appear together.
- Rosé Pine also offers pine, foam and iris. They are not part of the Scirocco palette yet: add them here, with a role,
  before using them.

## Typography

Font: **Outfit** (weights 400, 500, 600), self-hosted, `system-ui, sans-serif` as fallback.

| Style | Size | Weight | Line height | Letter spacing |
|---|---|---|---|---|
| Display (H1) | `clamp(36px, 5vw, 60px)` | 600 | 1.08 | -0.02em |
| Section title (H2) | 28px | 600 | normal | -0.01em |
| Item title (H3) | 20px | 500 | normal | 0 |
| Question (FAQ) | 18px | 500 | normal | 0 |
| Lead | `clamp(17px, 1.6vw, 20px)` | 400 | 1.55 | 0 |
| List | 17px | 400 | 2 | 0 |
| Body | 16px | 400 | 1.6 | 0 |
| UI (buttons, nav) | 15px | 500 | normal | 0 |
| Small (meta, legal) | 14px | 400 | 1.6 | 0 |
| Wordmark | 24px | 500 | normal | -0.02em |

- Display titles stay within two lines: `max-width: 13em` and balanced wrapping.
- Lead and body text stop at about 32–46em per line.

## Shape and space

- Radii: logo tile 34/120, images 20px, icon tiles 16px, buttons and icon buttons fully rounded (999px).
- Content width: `max-width: 1120px`, side padding 1.5rem.
- Sections: 3rem vertical padding; 4rem before the footer. Generous space above the first section:
  `clamp(3rem, 8vw, 6rem)`.
- Grids: `repeat(auto-fit, minmax(240px, 1fr))`, gaps 2rem rows / 3rem columns.
- Lines are 1px in `line`.

## Iconography

- Interface icons: [Lucide](https://lucide.dev), 24px grid, stroke 2, round caps and joins, `currentColor`.
- Sizes: 26px inside a 52px icon tile, 20px inside a 44px icon button.
- Brand marks (GitHub, Discord, …): the official marks from [Simple Icons](https://simpleicons.org), filled and
  unaltered, coloured with `currentColor`.
- Icons for the three components: Debian `layers`, Niri `gallery-horizontal` (a column with its neighbours peeking in,
  like Niri's scrolling layout), Dux Shell `app-window`.

## Components

- **Primary button**: gold pill, text `#191724`, 15px / 500, 44px tall (52px and 18px for the main call to action).
  Hover: slightly brighter.
- **Secondary button**: outlined pill, 1px `line` border, `text` colour, optional 20px icon before the label. Hover:
  `overlay` background.
- **Icon button**: 44px round, transparent, `muted` icon; hover `overlay` background and `text` icon. Always has an
  accessible label.
- **Icon tile**: 52px, radius 16px, `overlay` background, icon in the item's accent colour.
- **Text link**: `text` colour, underline in `line` with 3px offset; the underline takes the text colour on hover.
- **Stage notice**: only while the series is in alpha or beta. A full-width strip above the header, `surface`
  background and a 1px `line` border below, one centred 14px line: the series, its codename and the stage in `text` /
  500, then what the stage means in `muted`. Text only, no icon, no close button. On phones it breaks in two lines
  at the same point: the stage first, then what it means.
- **Footer**: the logo with the wordmark, the line "A modern desktop on solid ground." and the Discord button, then
  the site's links in groups (Scirocco, Community, Built on) with a 14px `text` / 500 title each; the legal lines
  below. Links in `muted`, `text` on hover.
- **Disclosure (FAQ)**: rows separated by `line`, question 18px / 500 with a chevron that turns on open, answer in
  `muted`. Native `<details>`, no script needed.
- **Theme toggle**: icon button showing the theme it switches to (sun in dark, moon in light). Follows the system until
  the user picks a theme, then remembers the choice.
- **Focus**: 2px `gold` outline, 2–3px offset, on every interactive element.

## Wallpapers

Sources in `wallpapers/`: `scirocco-torre-pali-dark.svg` and `scirocco-torre-pali-dawn.svg`, generated by
`wallpapers/generate.py` (`python3 generate.py` rewrites both next to the script). Edit the generator, not the SVGs.

### Torre Pali

The default wallpapers show Torre Pali, the worn coastal watchtower standing in the sea on the Ionian coast of Salento,
with the logo's boat sailing far out. They are an homage to the author's grandfather.

- **Dark**: sunset. The sun sets right behind the collapsed slope of the tower, which stands in backlight with a gold
  rim along its top; warm glow in the sky, a column of sun glitter across the waves.
- **Dawn**: sunrise. A smaller sun higher in the sky, a light sea, the tower lit from the front right.
- Shared: the tower in the lower left, mirrored in the calm water; the boat small on the horizon to the right; two
  gulls; five wave layers that grow taller, longer and darker towards the viewer.
- The tower outline is traced from a photo and simplified on purpose: nearly vertical left wall, rounded top, long
  collapsed slope to the right, plinth at the waterline, a darker band for the overgrown crown. No windows.

### Rules for every wallpaper

- Vector source at 3840 × 2160 (16:9), rendered to PNG for the system.
- Keep the subjects inside the safe area x 480–3360, y 270–1890: desktops scale wallpapers to cover the screen, and
  that area survives the crop to 4:3, 16:10 and 21:9. Horizontal bands (sky, horizon, waves) run the full width.
- Leave the upper part quiet for panels, windows and widgets. With Niri most of the wallpaper sits behind windows:
  one large, readable subject works better than several small ones.
- One composition, two variants: dark (Rosé Pine) and dawn (Rosé Pine Dawn).
- Palette colours only, plus steps mixed between two palette tones (the sea). Gold and rose stay dominant: Dux Shell
  derives the desktop theme from the wallpaper, so the wallpaper decides the colours of the whole desktop.
- Material style: flat shapes, soft shadows between layers, light coming from one side consistently. No text, no
  fine gradients that band once compressed.
- Names: `scirocco-<subject>-dark.svg` and `scirocco-<subject>-dawn.svg`.

### In the system

The OS repository renders every SVG in `packages/scirocco/branding/wallpapers/` to a 3840 × 2160 PNG
(`render-artwork`) and installs it in `/usr/share/backgrounds/scirocco/`. Copy the SVGs from here to ship them.

## Writing

- English, plain and short. Describe what something is, not how great it is.
- Product names as written by their projects: Debian 13 stable, Niri, Dux Shell.
- Scirocco is unofficial. Wherever Debian is named prominently, say so:
  "Not affiliated with the Debian Project. Debian is a registered trademark of Software in the Public Interest, Inc."
- Placeholders in square brackets and capitals (`[ISO SIZE]`, `[ANSWER]`) until the real value exists.
- The codename belongs to the major release, not to a version: Scirocco 13 “Torre Pali” covers every 13.x, alphas
  and betas included. Write it next to the series or a final version (Scirocco 13.0 “Torre Pali”), never next to a
  pre-release: Scirocco 13.0 Alpha 2, without codename. It appears only in public material (website, announcements),
  never in the system itself.
- While the series is in alpha or beta, say so on every page with the stage notice (see Components).

## Markdown pages

News posts and the manifesto (`src/pages/manifesto.md`) are Markdown, rendered by JAAMD inside `.jaamd-content
.prose`, in the site's type and colours. Alerts use the palette too: note `muted`, tip and important `rose`, warning
`gold`, caution `love`.

## 404

Centred like the hero: "404" small in `muted`, the title "Page not found", one line on what happened, then the home
page as the primary button and the news as the secondary one. Kept out of search results.

## Design page

`/design/` offers the logos and the wallpapers to download, with the colours, the type and a pointer to this file.
It is built from the files here: `src/design.ts` lists them, and the build renders every logo as PNG in eight sizes
(16 to 1024 px, longer side) and every wallpaper as PNG at 3840 × 2160, 2560 × 1440 and 1920 × 1080, next to the
SVGs. A new logo variant or wallpaper set goes in that list; wallpapers are grouped by codename. The page says that
the logo and the wallpapers were generated with AI, and that the design is open to contributions.

## Social preview

1200 × 630: the dark Torre Pali wallpaper with the logo, the wordmark and a short line on the sky, right-aligned.
Source in `og/og-image.html`, with the render command.
