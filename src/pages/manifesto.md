---
layout: '#layouts/Markdown.astro'
title: Manifesto
description: Why Scirocco exists, what goes into it and what stays out.
next:
    - { label: Download, href: '/#download' }
    - { label: What Scirocco is made of, href: /about/ }
---

How Scirocco came to be is told in [Introducing Scirocco](/news/introducing-scirocco/). This page sets out the criteria behind it, so that those who use it, or feel like lending a hand, know what to expect.

## Why it exists

Installing [Niri](https://niri-wm.github.io/niri/) on [Debian Stable](https://www.debian.org/), adding a shell like [Dux Shell](https://duxlabs.dev) and setting them up so that they work together takes a few extra steps, and many people (a little out of laziness, too) end up not trying them for that reason alone. Scirocco is a derivative of Debian where those steps are already done, and you can try it from a USB stick before deciding whether to install it.

It is made for those who want **Debian Stable underneath and a recent desktop on top**, to be used mostly with the keyboard. Having used Linux before helps, but you can manage without.

## What goes into it

Debian, Niri and Dux Shell stay as their authors made them, **without patches or third-party plugins**. They also keep their own pace, so Debian changes little for years, while Niri and Dux Shell are updated often and their new versions come directly from Dux Labs. Scirocco adds its look, a help window and the few scripts needed to make everything work together, and if something can be done without another component, it does without.

The apps are few for the same reason, more or less what you need to get started, and the others you install yourself. The colours are those of [Rosé Pine](https://rosepinetheme.com/), however you can change them along with the rest of the desktop. You can also remove the Scirocco packages altogether, and what remains is a working Debian with Niri and Dux Shell.

## Software and licences

Scirocco gives priority to **free and open source software**. The exception is the non-free firmware packaged by Debian, which is included because a lot of common hardware needs it, while proprietary apps are not there by default, but you can install them if you need them.

Most of what you find in Scirocco is the work of other people, so the [About](/about/) page says where each part comes from, who makes it and what Scirocco changes. The files written for Scirocco are under the [MIT License](https://github.com/scirocco-os/scirocco/blob/main/LICENSE), while everything else keeps its own licence. When an improvement can also be useful to the original projects, the idea is to propose it there, as far as time allows.

## How it is developed

Scirocco is an independent project, developed in the time available, so some things may take a while.

Artificial intelligence tools are also used, for the code as well as for the logo and the wallpapers, but every change is **read, understood and tested by a person** before it ends up in the system.

If you want to contribute, you are welcome on [GitHub](https://github.com/scirocco-os/scirocco) and [Discord](https://discord.sciroccoos.org), whatever your experience and even just to ask something, as long as everyone is treated with respect. A proposed change is accepted if the system keeps working and if it fits with what is written here, so it may happen that one is turned down.
