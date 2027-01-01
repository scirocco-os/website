---
layout: '#layouts/Markdown.astro'
title: About
description: What Scirocco is made of, what it adds and who to thank.
next:
    - { label: Download, href: '/#download' }
    - { label: Read the user guide, href: /guide/ }
---

Scirocco brings Niri and Dux Shell to Debian 13 stable, ready from the first boot. Why it exists is in the [manifesto](/manifesto/).

## What it adds

Niri, Dux Shell and the other programs are the packages published by Debian and Dux Labs, with no patches. Scirocco adds a few packages of its own, named `scirocco-*`:

- **The look:** new users start with the Rosé Pine theme, the Torre Pali wallpaper, a dock and a few default apps. Everything can be changed.
- **The system:** Debian's updates install on their own, swap is compressed in memory and shutdown waits less for stuck services.
- **Scirocco Help:** a welcome window with links to settings, guides and the community.

They can be [removed](/guide/#removing-scirocco) without reinstalling.

## Compared to Debian

It is Debian 13 stable, with firmware, printing, Bluetooth and automatic updates already set up. If you already have Debian, you can [add Scirocco to it](/guide/#on-an-existing-debian).

## Who makes it

An independent project, free of charge and open source, not affiliated with Debian, Niri or Dux Labs. Scirocco's own files are under the MIT License and every other program keeps its own.

## The name

The [scirocco](https://en.wikipedia.org/wiki/Sirocco) is the warm wind that blows across the Mediterranean, from the Sahara to southern Italy. Torre Pali, the name of Scirocco 13, is the watchtower in its wallpaper: it stands in the sea on the coast of Salento.

## Firmware

The only non-free part is the firmware packaged by Debian, for Wi-Fi, graphics, sound and Bluetooth on common hardware.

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
