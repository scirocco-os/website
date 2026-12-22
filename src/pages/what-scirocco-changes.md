---
layout: '#layouts/Markdown.astro'
title: What Scirocco changes
description: What Scirocco adds to Debian, Niri and Dux Shell, and how to remove it.
---

Niri, Dux Shell and the other programs are the packages published by Debian and Dux Labs, with no patches. Scirocco adds a few packages of its own, named `scirocco-*`.

## The desktop

New users start with the Rosé Pine theme, the Torre Pali wallpaper, a dock and a few default apps. Scirocco Help, the welcome window, links to settings, guides and the community. Everything can be changed.

## The system

Debian's updates install on their own, swap is compressed in memory and shutdown waits less for stuck services. The name, the boot menu and the installer have the Scirocco look.

## Firmware

The non-free firmware packaged by Debian is included, for Wi-Fi, graphics, sound and Bluetooth on common hardware.

## Where packages come from

- [Debian](https://www.debian.org): the system and most of the apps.
- [Dux Labs](https://duxlabs.dev): Niri, Dux Shell and its apps, updated directly by them.
- [Scirocco](https://github.com/scirocco-os/scirocco/tree/main/packages/scirocco): the `scirocco-*` packages, with every setting in the source.

## Removing Scirocco

Remove its packages and restart:

```sh
sudo apt remove 'scirocco-*'
```

Debian, Niri, Dux Shell and your apps stay and keep getting updates. The desktop goes back to the Dux Shell look.
