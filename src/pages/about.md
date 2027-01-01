---
layout: '#layouts/Markdown.astro'
title: About
description: What Scirocco is made of, what it adds and who to thank.
next:
    - { label: Download, href: '/#download' }
    - { label: Read the user guide, href: /guide/ }
---

Scirocco is Debian 13 stable with Niri and Dux Shell already in place. Here you find what it is made of and where each part comes from, while the reasons behind it are in the [manifesto](/manifesto/).

## What it is made of

Underneath there is Debian 13 stable, with its programs and its security updates. On top of it, Niri takes care of the windows, while Dux Shell brings the bar, the launcher and the settings. Both come directly from the Dux Labs packages, so they move at their own pace and get new versions more often than the rest of the system.

Scirocco puts them together as they are, without patches, and the credit stays with those who do the work. The only non-free part is the firmware packaged by Debian, which makes Wi-Fi, graphics, sound and Bluetooth work on common hardware.

## What Scirocco adds

Not much, since the idea is to give you a base to start from: the Rosé Pine colours, the Torre Pali wallpaper, the dock, a few default apps and a welcome window with the links that may come in handy. Printing, Bluetooth and Debian's automatic updates are already set up too.

You can change the look from the settings, or [remove the Scirocco packages](/guide/#removing-scirocco) without reinstalling, and what remains is a Debian with Niri and Dux Shell.

## Compared to Debian

It is still Debian, so the packages, the commands and the guides you find around are the same. If you already have it on your computer, you can [add Scirocco to it](/guide/#on-an-existing-debian) instead of starting over.

## Who makes it

Scirocco is an independent project, free of charge and open source, and it is not affiliated with Debian, Niri or Dux Labs. Its own files are on [GitHub](https://github.com/scirocco-os/scirocco) under the MIT License, while every other program keeps its own.

## The name

The [scirocco](https://en.wikipedia.org/wiki/Sirocco) is the warm wind that reaches the south of Italy from the sea. There, on the coast of Salento, stands the tower of Torre Pali, which gives version 13 its codename and is the one you see on the wallpaper. The whole story is in [Introducing Scirocco](/news/introducing-scirocco/).

## Thanks to

[Debian](https://www.debian.org), the base of everything, [Ivan Molodetskikh (YaLTeR)](https://github.com/YaLTeR) and the contributors of [Niri](https://niri-wm.github.io/niri/), and [Dux Labs](https://duxlabs.dev), with [bbedward](https://github.com/bbedward), [purian23](https://github.com/purian23) and the other contributors, for Dux Shell, its apps and the Debian packages of Niri.

Then [GNOME](https://www.gnome.org) for Files and the other apps, [Calamares](https://calamares.io) for the installer, [Rosé Pine](https://rosepinetheme.com) for the colours and the [openSUSE Build Service](https://build.opensuse.org), which builds and hosts the Scirocco packages.

Finally, two projects that started from Debian before Scirocco did: [Aleksey Samoilov](https://gitlab.com/Sunderland93) with [TileOS](https://tile-os.com), whose [live-build setup](https://gitlab.com/tile-os/iso-builder) was a reference for the ISO, and [Drew (JustAGuyLinux)](https://justaguylinux.com) with [Butterbian](https://butterbian.org). There is a lot to learn from how they approach it all.

The other programs come from Debian, and you find the authors and the licence of each one on [Debian Packages](https://packages.debian.org/trixie/).
