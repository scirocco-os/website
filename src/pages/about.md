---
layout: '#layouts/Markdown.astro'
title: About
description: What Scirocco is made of, what it adds and who to thank.
next:
    - { label: Download, href: '/#download' }
    - { label: Read the user guide, href: /guide/ }
---

Scirocco is Debian 13 stable with Niri and Dux Shell already installed and set up. This page sums up what is inside and who makes it, while the criteria behind it are in the [manifesto](/manifesto/).

## What it is made of

Underneath there is **Debian 13 stable**, with its programs and its security updates. **Niri** takes care of the windows, while **Dux Shell** is the desktop around them, with the bar, the launcher and the settings. Both come from the Dux Labs packages, without patches, and are updated more often than the rest of the system.

It is all free software except for the firmware, which is packaged by Debian and makes Wi-Fi, graphics, sound and Bluetooth work on common hardware.

## What Scirocco adds

The Rosé Pine colours, the Torre Pali wallpaper, the dock, a few default apps and a welcome window with some useful links. Printing, Bluetooth and Debian's automatic updates are also set up already.

The look can be changed from the settings. If you prefer to do without it, you can [remove the Scirocco packages](/guide/#removing-scirocco) without reinstalling, and what remains is a Debian with Niri and Dux Shell.

## Compared to Debian

The packages, the commands and the guides you find around are the same, since it is still Debian. If you already have Debian 13 on your computer, you can also [add Scirocco to it](/guide/#on-an-existing-debian), although this way is still experimental.

## Who makes it

Scirocco is made by [Kasui92](https://lucapattocchio.dev), and the source is on [GitHub](https://github.com/scirocco-os/scirocco), where you can also report a problem or propose a change. It is free of charge and is not affiliated with Debian, Niri or Dux Labs. Its own files are under the MIT License, while every other program keeps its own.

## The name

The [_scirocco_](https://en.wikipedia.org/wiki/Sirocco) is the warm wind that reaches the south of Italy from the sea. There, on the coast of Salento, stands the tower of Torre Pali, which gives version 13 its codename and is the one you see on the wallpaper. The whole story is in [Introducing Scirocco](/news/introducing-scirocco/).

## Thanks to

[Debian](https://www.debian.org), the base of everything, [Ivan Molodetskikh (YaLTeR)](https://github.com/YaLTeR) and the contributors of [Niri](https://niri-wm.github.io/niri/), and [Dux Labs](https://duxlabs.dev), with [bbedward](https://github.com/bbedward), [purian23](https://github.com/purian23) and the other contributors, for Dux Shell, its apps and the Debian packages of Niri.

Then [GNOME](https://www.gnome.org) for Files and the other apps, [Calamares](https://calamares.io) for the installer, [Rosé Pine](https://rosepinetheme.com) for the colours and the [openSUSE Build Service](https://build.opensuse.org), which builds and hosts the Scirocco packages.

Finally, two other projects based on Debian, from which Scirocco has learnt something: [Aleksey Samoilov](https://gitlab.com/Sunderland93) with [TileOS](https://tile-os.com), whose [live-build setup](https://gitlab.com/tile-os/iso-builder) was a reference for the ISO, and [Drew (JustAGuyLinux)](https://justaguylinux.com) with [Butterbian](https://butterbian.org).

The other programs come from Debian, and you find the authors and the licence of each one on [Debian Packages](https://packages.debian.org/trixie/).
