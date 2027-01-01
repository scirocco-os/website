---
layout: '#layouts/Markdown.astro'
title: Design guidelines
description: 'How Scirocco looks: the logo, the colours, the type and the wallpapers.'
---

The files to download are on the [design page](/design/).

## Principles

- Calm: flat colour, no gradients, no shadows, no effects. Structure comes from space and type.
- Dark and light: everything comes in both, dark by default.

## Wordmark

- Lowercase: **scirocco**, Outfit 500, letter-spacing -0.02em.
- Beside the icon, the icon is 1.5 times the wordmark size, 10px apart with a 36px icon and a 24px wordmark. The pair
  never wraps.

## Logo

A sail boat seen from the side, inside a rounded square tile: mast, sail, yard and hull, one colour each. The tile is
base, the mast and the yard rose, the sail gold and the hull love, from the dark or the light palette.

Geometry, on a 120 × 120 grid:

- Tile: full square, corner radius 34 (about 28% of the side).
- Mast: 5 × 60 at x 60, y 34, fully rounded.
- Sail: `M38 44 L98 19 Q102 62 66 88 Q52 66 38 44 Z`.
- Yard: line from (33, 46) to (101, 17), stroke 4, round caps.
- Hull: `M26 92 H98 Q94 104 82 104 H40 Q30 104 26 92 Z`.

Rules:

- Use the icon where a square shape is expected (favicons, avatars, app icons), the boat without the tile on photos
  and backgrounds outside the palette.
- Pick the variant by background: dark files on dark, light files on light.
- Keep the colours, proportions and orientation. No outlines, shadows or effects.
- At least 16px for the icon, 20px for the boat.

## Colour

[Rosé Pine](https://rosepinetheme.com) for the dark theme, Rosé Pine Dawn for the light one. Use the roles, not raw
values.

| Role    | Dark      | Light     | Used for                                                     |
| ------- | --------- | --------- | ------------------------------------------------------------ |
| base    | `#191724` | `#faf4ed` | Backgrounds, the logo tile                                   |
| surface | `#1f1d2e` | `#fffaf3` | Raised areas                                                 |
| overlay | `#26233a` | `#f2e9e1` | Hover, placeholders                                          |
| line    | `#403d52` | `#dfdad9` | Dividers, outlines, selection                                |
| text    | `#e0def4` | `#575279` | Body and headings                                            |
| muted   | `#908caa` | `#6e6a86` | Secondary text                                               |
| gold    | `#f6c177` | `#ea9d34` | Main action, Debian, the sail, the line under "Solid Ground" |
| rose    | `#ebbcba` | `#d7827e` | Niri, the mast and the yard                                  |
| love    | `#eb6f92` | `#b4637a` | Dux Shell, the hull, errors                                  |
| pine    | `#31748f` | `#286983` | Success                                                      |
| foam    | `#9ccfd8` | `#56949f` | Information                                                  |

- Text on gold is always `#191724`, in both themes.
- Each part of the system has its accent: Debian gold, Niri rose, Dux Shell love. Keep the mapping wherever the three
  appear together.
- Status colours follow Rosé Pine: love for errors, gold for warnings, foam for information, pine for success.
- Rosé Pine also has iris. It is not part of the palette yet: give it a role before using it.

## Type

[Outfit](https://fonts.google.com/specimen/Outfit) in weights 400, 500 and 600, with `system-ui, sans-serif` as
fallback. Titles 600, labels and buttons 500, text 400.

## Wallpapers

Every wallpaper:

- Is a vector drawing at 3840 × 2160 (16:9), in a dark (Rosé Pine) and a light (Rosé Pine Dawn) version of the same
  composition.
- Keeps its subjects inside x 480–3360, y 270–1890: that area survives the crop to 4:3, 16:10 and 21:9. Horizontal
  bands (sky, horizon, waves) run the full width.
- Leaves the upper part quiet for panels and windows. With Niri most of the wallpaper sits behind windows: one large,
  readable subject works better than several small ones.
- Uses palette colours only, plus steps mixed between two of them. Gold and rose stay dominant: Dux Shell takes the
  desktop's colours from the wallpaper.
- Is flat: plain shapes, soft shadows between layers, light from one side. No text, no fine gradients that band once
  compressed.

### Wind and Gust

The wallpapers of Scirocco itself, not tied to a version: bands of wind that start narrow on the left and open to the
right, with the boat of the logo, upright and without shadow.

- Wind: the boat large in the centre, the bands behind it in steps close to the background.
- Gust: the boat on the left, resting on the wind where it is level. The bands take the colours of the logo, with gold
  the widest of the bright ones, and a soft shadow between them.

### Torre Pali

The coastal watchtower standing in the sea on the Ionian coast of Salento, with the logo's boat sailing far out.

- Dark: sunset. The sun sets right behind the collapsed slope of the tower, which stands in backlight with a gold rim
  along its top; warm glow in the sky, a column of sun glitter across the waves.
- Light: sunrise. A smaller sun higher in the sky, a light sea, the tower lit from the front right.
- Both: the tower in the lower left, mirrored in the calm water; the boat small on the horizon to the right; two
  gulls; five wave layers that grow taller, longer and darker towards the viewer.
- The tower is traced from a photo and simplified on purpose: nearly vertical left wall, rounded top, long collapsed
  slope to the right, plinth at the waterline, a darker band for the overgrown crown. No windows.
