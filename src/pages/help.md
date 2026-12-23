---
layout: '#layouts/Markdown.astro'
title: Help
description: First steps with Scirocco, software, updates, how to remove it and where to ask.
---

## First steps

Niri places windows side by side on a strip that scrolls: a new window opens next to the others instead of on top of them. Most actions have a shortcut with the `Super` key, the one with the Windows logo on many keyboards.

| Shortcut                 | Action                                 |
| ------------------------ | -------------------------------------- |
| `Super+Space`            | Open the launcher                      |
| `Super+T`                | Open a terminal                        |
| `Super+Left` and `Right` | Move between windows                   |
| `Super+O`                | See all windows and workspaces at once |
| `Super+F`                | Widen the window to the whole screen   |
| `Super+Q`                | Close the window                       |

Scirocco Help, in the launcher, opens the full list of shortcuts and the Dux Shell welcome, where you choose theme, wallpaper, bar and dock.

Settings, in the launcher or with `Super+,`, covers Wi-Fi, Bluetooth, displays, keyboard, printers and users. The time zone changes with a command, for example:

```sh
timedatectl set-timezone Europe/Rome
```

## Adding software

Scirocco starts with the essentials and leaves the rest to you. The whole Debian archive is one command away, for example:

```sh
sudo apt install libreoffice
```

The same command installs a `.deb` file you downloaded, given its path:

```sh
sudo apt install ./Downloads/example.deb
```

If you prefer an app store, install GNOME Software once and use it from the launcher:

```sh
sudo apt install gnome-software
```

Some apps are not in Debian but on [Flathub](https://flathub.org), which is a separate source, not reviewed by Debian or Scirocco. Follow [Flathub's guide for Debian](https://flathub.org/setup/Debian) to add it.

If Firefox is in English, add your language by its code, such as `it` for Italian or `pt-br` for Brazilian Portuguese:

```sh
sudo apt install firefox-esr-l10n-it
```

## Updates

Debian's security and stable updates, new kernels included, install on their own in the background, together with Scirocco's packages. Restart the computer to use a new kernel.

Dux Shell and Niri are updated often, directly by Dux Labs. Dux Shell tells you when new versions are ready and installs them after asking for your password. To install everything from a terminal:

```sh
sudo apt update && sudo apt full-upgrade
```

## Newer hardware

The kernel of Debian 13 dates from the end of 2024. If part of a more recent computer does not work, try the newer kernel and firmware in Debian's backports:

```sh
sudo apt update
sudo apt install -t trixie-backports linux-image-amd64 firmware-linux
```

Restart to use them. The previous kernel stays in the boot menu, under Advanced options, in case something gets worse.

## Going back in time

Timeshift takes snapshots of the system and brings it back to one of them, for example after an update that went wrong. Your personal files are not touched.

```sh
sudo apt install timeshift
```

Open it from the launcher, choose BTRFS and create a snapshot before a big change. It works with the disk layout Scirocco sets up when it erases the disk.

## Removing Scirocco

Remove its packages and restart:

```sh
sudo apt remove 'scirocco-*'
```

Debian, Niri, Dux Shell and your apps stay and keep getting updates. The desktop goes back to the Dux Shell look.

## Learning more

- [Debian documentation](https://www.debian.org/doc/), for the system underneath.
- [Niri documentation](https://niri-wm.github.io/niri/), for windows, workspaces and shortcuts.
- [Dux Shell documentation](https://duxlabs.dev/docs), for the bar, the launcher and the settings.

## Asking and reporting

Ask questions and share ideas in the [discussions](https://github.com/scirocco-os/scirocco/discussions) or on [Discord](https://discord.sciroccoos.org). If something does not work, [report it](https://github.com/scirocco-os/scirocco/issues) with the steps to reproduce it and the Scirocco version, shown by `cat /etc/os-release`.
