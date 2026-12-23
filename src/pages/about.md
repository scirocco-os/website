---
layout: '#layouts/Markdown.astro'
title: About
description: What Scirocco is made of, what it adds and who to thank.
---

Scirocco brings Niri and Dux Shell to Debian 13 stable, ready from the first boot. Why it exists is in the [manifesto](/manifesto/).

## What it adds

Niri, Dux Shell and the other programs are the packages published by Debian and Dux Labs, with no patches. Scirocco adds a few packages of its own, named `scirocco-*`:

- **The look:** new users start with the Rosé Pine theme, the Torre Pali wallpaper, a dock and a few default apps. Everything can be changed.
- **The system:** Debian's updates install on their own, swap is compressed in memory and shutdown waits less for stuck services.
- **Scirocco Help:** a welcome window with links to settings, guides and the community.

They can be [removed](/help/#removing-scirocco) without reinstalling.

## Firmware

The non-free firmware packaged by Debian is included, for Wi-Fi, graphics, sound and Bluetooth on common hardware.

## Thanks to

- [Debian](https://www.debian.org), the base of everything.
- [Niri](https://niri-wm.github.io/niri/), by [Ivan Molodetskikh (YaLTeR)](https://github.com/YaLTeR) and contributors.
- [Dux Labs](https://duxlabs.dev), for Dux Shell, its apps and the Debian packages of Niri.
- [GNOME](https://www.gnome.org), for Files and the other GNOME apps.
- [Calamares](https://calamares.io), the installer.
- [Rosé Pine](https://rosepinetheme.com), the palette.
- [openSUSE Build Service](https://build.opensuse.org), which builds and hosts the Scirocco packages.
- [TileOS](https://gitlab.com/tile-os/iso-builder), whose live-build setup served as a structural reference.

The other programs come from Debian, which records the authors and licence of each one on [Debian Packages](https://packages.debian.org/trixie/).
