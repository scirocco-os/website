---
layout: '#layouts/Guide.astro'
title: User guide
description: What to know before installing Scirocco, how to install it, use it every day and fix or undo things.
---

How to try and install Scirocco, use it every day and fix what does not work.

## Before you start

You can keep [Windows](#next-to-windows), try Scirocco in a [virtual machine](#in-a-virtual-machine) and [go back to plain Debian](#removing-scirocco) without reinstalling. How it differs from Debian is in [About](/about/#compared-to-debian).

### Experience with Linux

It helps, but you can manage without, since the bar, the launcher and the settings work with the mouse, while windows are quicker to move with the keyboard. A few things, such as [adding apps](#apps), start from a command to copy from this guide.

### Your hardware

What works with Debian 13 works here too, and the [live session](#trying-it) is the quickest way to find out. The minimum requirements are next to the [download](/#download). A recent computer may need a [newer kernel](#newer-hardware), and [NVIDIA cards](#nvidia-cards) need their own driver.

Secure Boot can stay on, but the NVIDIA driver may need an [extra step](https://wiki.debian.org/SecureBoot).

Reports from real computers are collected in [this discussion](https://github.com/scirocco-os/scirocco/discussions/11), where you can add yours.

### When Debian 14 comes out

Scirocco 13 stays on Debian 13 and keeps getting its updates. There is no date yet for a version based on Debian 14.

## Install

### Trying it

Write the [ISO](/#download) to a USB stick with a tool like [balenaEtcher](https://etcher.balena.io), restart the computer and pick the stick from the boot menu, usually opened with F12, F2 or Esc.

The desktop starts without touching your disk. If it asks for a password, use `live`.

### Installing it

Open Install Scirocco from the dock. It asks for the language, the keyboard, the disk and your user, and takes a few minutes.

### Next to Windows

For a dual boot, choose Install alongside in the installer: it shrinks the Windows partition to make room, and you pick the system each time the computer starts.

Before that, back up your files, turn off BitLocker (Device encryption on Windows Home) and leave Windows with Restart instead of Shut down.

If the clock is wrong in Windows afterwards, run this in Scirocco:

```sh
timedatectl set-local-rtc 1
```

### Encrypting the disk

The installer asks for a password that then unlocks the disk at every start, typed with the keyboard you chose.

If you partition by hand, keep `/boot` on its own partition, not encrypted: without it the password only works with the letters and numbers of an American keyboard.

### In a virtual machine

Niri needs working 3D acceleration: without it the screen stays black after the logo. It is often off in a new virtual machine.

- **virt-manager:** in Video choose Virtio with 3D acceleration, in Display Spice turn on OpenGL and set Listen type to None. It uses QEMU, where Scirocco is tested.
- **VMware and VirtualBox:** turn on 3D acceleration in the display settings. Some people still get a black screen.

If it stays black, start Scirocco from a USB stick, which leaves the disk alone until you install it.

### On an existing Debian

Scirocco can also be added to the Debian 13 you already have. This way is experimental, tried on a minimal Debian and on one with GNOME.

Add the Scirocco and Dux Labs repositories:

```sh
wget https://download.opensuse.org/repositories/home:/scirocco-os/Debian_13/all/scirocco-archive-keyring_PACKAGE_VERSION_all.deb
sudo apt install ./scirocco-archive-keyring_PACKAGE_VERSION_all.deb
sudo apt update
```

Then install the desktop and restart:

```sh
sudo apt install --no-install-recommends xdg-desktop-portal-gnome
sudo apt install scirocco-desktop
```

- **With GNOME:** choose Niri from the gear button of the login screen. Keep that login screen, without turning on the Dux Shell one.
- **If the bar shows no network:** Debian is still managing it through `/etc/network/interfaces`. [Move it to NetworkManager](https://lucapattocchio.dev/blog/networkmanager-on-debian-trixie/), saving the Wi-Fi password before you restart.
- **If you already use Niri or Dux Shell:** your configuration stays as it is, without the Scirocco look.

## Use

### First steps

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

### Settings

Settings, in the launcher or with `Super+,`, covers Wi-Fi, Bluetooth, displays, keyboard, printers and users. The time zone changes with a command, for example:

```sh
timedatectl set-timezone Europe/Rome
```

### Apps

Firefox, Files, the Alacritty terminal, Papers for PDFs, Loupe for images, Celluloid for videos, Dux Edit, Dux Calendar, Calculator and Disks are already there, and you can add the others you need.

The whole Debian archive is one command away, for example:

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

### Language

The live session starts in English. The installed system uses the language you choose in the installer, as far as each program is translated.

If Firefox is in English, add your language by its code, such as `it` for Italian or `pt-br` for Brazilian Portuguese:

```sh
sudo apt install firefox-esr-l10n-it
```

You can also [help translate](https://github.com/scirocco-os/scirocco/blob/main/CONTRIBUTING.md) the welcome window.

### Updates

Debian's security and stable updates, new kernels included, install on their own in the background, together with Scirocco's packages. Restart the computer to use a new kernel.

Dux Shell and Niri are updated often, directly by Dux Labs. Dux Shell tells you when new versions are ready and installs them after asking for your password. To install everything from a terminal:

```sh
sudo apt update && sudo apt full-upgrade
```

### Learning more

- [Debian documentation](https://www.debian.org/doc/), for the system underneath.
- [Niri documentation](https://niri-wm.github.io/niri/), for windows, workspaces and shortcuts.
- [Dux Shell documentation](https://duxlabs.dev/docs), for the bar, the launcher and the settings.

## Fix and undo

### Known problems

- **Black screen after the logo:** Niri does not work without 3D acceleration, which is often off [in a virtual machine](#in-a-virtual-machine). It is followed in [issue 10](https://github.com/scirocco-os/scirocco/issues/10), and Niri has an [open proposal](https://github.com/niri-wm/niri/pull/3959) to do without it.

### Newer hardware

The kernel of Debian 13 dates from the end of 2024. If part of a more recent computer does not work, try the newer kernel and firmware in Debian's backports:

```sh
sudo apt update
sudo apt install -t trixie-backports linux-image-amd64 firmware-linux
```

On ARM the kernel package is `linux-image-arm64`.

Restart to use them. The previous kernel stays in the boot menu, under Advanced options, in case something gets worse.

### NVIDIA cards

Install the driver with [Debian's guide](https://wiki.debian.org/NvidiaGraphicsDrivers) and read [Niri's notes](https://github.com/niri-wm/niri/wiki/Nvidia) on known quirks.

### Restoring the system

Timeshift takes snapshots of the system for a rollback, for example after an update that went wrong. Your personal files are not touched.

```sh
sudo apt install timeshift
```

Open it from the launcher, choose RSYNC, which includes the kernel, and create a snapshot before a big change. The first one takes a few minutes and a few gigabytes.

### Removing Scirocco

To uninstall Scirocco and go back to plain Debian there is no need to reinstall. Remove its packages and restart:

```sh
sudo apt remove 'scirocco-*'
```

Debian, Niri, Dux Shell and your apps stay and keep getting updates. The desktop goes back to the Dux Shell look.

If you had added Scirocco to an existing Debian, do not run `apt autoremove` afterwards: it would also remove Niri, Dux Shell and the network manager.

### Reporting a problem

Report [what does not work](https://github.com/scirocco-os/scirocco/issues) on GitHub, with the steps to reproduce it and the Scirocco version, shown in Scirocco Help. For questions there are the [discussions](https://github.com/scirocco-os/scirocco/discussions) and [Discord](https://discord.sciroccoos.org).
