---
title: Introducing Scirocco
date: 2026-12-31
description: How Scirocco came to be, where its name comes from and what you will find inside.
---

I don't remember exactly when I first got my hands on [**niri**](https://github.com/niri-wm/niri), but I do remember very well the first time I heard about it. In a now distant past (a year and a half ago, I think), I was chatting about [GNOME](https://www.gnome.org) in a Discord server that had nothing to do with GNOME, and a strange person, with an air of authority, started raving about a tiling window manager that, besides having horizontal scrolling, really smooth animations and an overview, promised to do something that few others did: not break your configuration between one release and the next. To me it was incredible, honestly. And so was the person telling me about it.
Thanks again, [**abenz**](https://github.com/abenz1267)!

From then on, partly carried by the enthusiasm of the moment and partly because I honestly believed in what I was seeing, I made it my business to get niri known, especially in the Debian and Ubuntu world. After all, people who use these distributions are used to stable systems and more canonical environments. [Sway](https://swaywm.org) and [i3](https://i3wm.org) have been around for years and not everyone knows they exist, let alone [Hyprland](https://hypr.land) or niri... even if [r/unixporn](https://www.reddit.com/r/unixporn/) sometimes seems to suggest otherwise!

The reason for this resistance is quickly told, though, and I had already mentioned it in my [article on how to install it](https://lucapattocchio.dev/blog/niri-on-debian-trixie/): many people, me included, don't try anything different just because it can't be found in the official repositories of their distro. Debian gives you reliability, but for certain things it asks you for a few extra steps. And those who use it tend to be lazy. I, for one, am very lazy.

So, if we are all lazy, but I still want you to try it, what is the best way to nudge you? A LIVE ISO!

The thought of actually making a distro out of it, to tell the truth, was incubated in a chat with [**MeltingBots**](https://www.youtube.com/@meltingbots), so part of the blame lies there too.

And so here we are...

## A base, not my configuration

I decided to create a system that started from what I use every day, but without actually putting anything on top of it.

It is a bit the opposite of what is popular now, where everything is _opinionated_. I have been there too, mind you, and I don't disown it, however I have come to think that living in other people's configurations is very nice at the beginning, but tiring in the long run. If I then have to spend time adjusting what I don't like until it suits me, I am just wasting time that I could have invested at the start of the journey. The charm of [Debian](https://www.debian.org), as well as of [Arch](https://archlinux.org) and many other purer distros, lies precisely in handing the keys to everything to the end user and encouraging them to discover and be curious. Flavours do nothing more than give you a working configuration, but the logic is the same. This is where Scirocco sits. Sure, there are themes and branding, but nothing more than what is needed to give some initial cohesion. Then everything can be customised or thrown away. And that's fine!

When I chose where to start from, I preferred to rely on something I already knew and that, deep down, I thought had once found itself with my very same goal. Rather than reinventing the wheel, I preferred to look at those who are much wiser than me. [**TileOS**](https://tile-os.com) and [**Butterbian**](https://butterbian.org) are two projects that I know well and that I have always followed, as a lurker, mind you. I admire their work and... damn, they do it well. I have used both and I still marvel at the fact that everything is available to everyone, and I think there is a lot to learn from how they approach it all.

But I wanted niri, and the reason is still the one that had struck me on Discord: the configuration I write today keeps working with the next release too, which is no small thing for those who use Debian, since you choose it precisely to avoid surprises. Then there is the scrolling, of course, with windows sitting one next to the other instead of all being squeezed into the same screen, and I also find in it many of those features that I have always liked in the more canonical desktop environments. niri, however, takes care of the windows and little else, so on top of it I put [**Dux Shell**](https://github.com/duxlabs-dev/dux-shell), which is the shell I use every day, with bar, launcher and settings already in place. It is very simple and above all it integrates really well with niri.

<figure>
<div class="light:hidden">

![The Scirocco desktop in the dark theme, with the tower and the sailing boat at sunset](../../src/assets/screenshots/scirocco-desktop-dark.png)

</div>
<div class="hidden light:block">

![The Scirocco desktop in the light theme, with the tower and the sailing boat at sunrise](../../src/assets/screenshots/scirocco-desktop-dawn.png)

</div>
<figcaption>The Scirocco desktop, as you find it at the first start.</figcaption>
</figure>

Underneath there is still Debian Stable, as stable as possible, while niri and Dux Shell come directly from the [Dux Labs](https://duxlabs.dev) packages, so they move at their own pace and are looked after by people who have every interest in doing it well. I put them together and package them, without patches and without claiming to do anything extraordinary, which is why I really care that the credit always stays with those who do the work.

And that is also part of why Scirocco exists. Laziness has something to do with it, mind you, but there is also the wish to do something for the community: everything I use every day is there, available to everyone, thanks to people who put their time into it, and it seemed right to put in a bit of mine. In my case that means clearing away those extra steps that keep out people who are perhaps just curious, so that niri, Dux Shell and Debian can reach someone who would otherwise never have tried them.

## The name and my grandfather

At that point, the name was missing. At first I wanted to give a little nod to the great maintainers, who have a certain tradition of winds, boats and nautical symbols, so I was considering _maestrale_, _tramontana_ and so on. Then, however, I remembered something from my childhood, and I couldn't help tying it to this distro.

I had a house in [**Torre Pali**](https://it.wikipedia.org/wiki/Torre_Pali), a small fishing harbour in Salento, in the south of Italy, and my grandfather would sit there, on the veranda, guessing the winds a bit as if he were a compass rose: he looked at the sea and could tell whether it was blowing from the south, the _[scirocco](https://en.wikipedia.org/wiki/Sirocco)_, or from the north. And to me, as I was little, he told the stories of how those two, the cool one and the warm one, used to quarrel with each other.

He actually preferred the _tramontana_ because, as we say in dialect, _’ndrafischa li morti_, it cools down even the dead. But the scirocco came from the sea, and he loved the sea.

_I miss you, nonno, and I miss playing cards with you on that veranda._

The whole [design](https://sciroccoos.org/design/) came out of that memory too, and I wanted to keep it very simple. The tower of Torre Pali, which gives version 13 its codename, is on the wallpaper, at sunrise with the light theme and at sunset with the dark one, and the sailing boat you can see offshore is the same one as in the logo. The colours are those of [Rosé Pine](https://rosepinetheme.com), which I use pretty much everywhere and which gives me the feeling of warm Mediterranean nights.

<figure>

![The ruined watchtower of Torre Pali, standing in shallow water by the beach](./torre-pali.jpg)

<figcaption>The real tower of Torre Pali, the one on the wallpaper. Photo by Fabrizio Garrisi, resized, <a href="https://commons.wikimedia.org/wiki/File:40A_-_Torre_Pali.jpg">Wikimedia Commons</a>, <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a>.</figcaption>
</figure>

(Small note: because of a [certain German car](https://en.wikipedia.org/wiki/Volkswagen_Scirocco), scirocco is a premium domain, so I had to find another way to get there, namely [sciroccoos.org](https://sciroccoos.org).)

## Make it yours

All this, however, is my memory and it doesn't have to be yours. You can change theme, wallpaper, bar and dock from the settings, while the name, the logo and the boot screen are in separate packages, which you can [remove with one command](https://sciroccoos.org/guide/#removing-scirocco) and without reinstalling anything. What remains is a Debian with niri and Dux Shell, to dress up as you prefer, and at that point it is yours in every respect. That is perfectly fine with me, since the whole point was to give you something to start from.

The rest of what I care about is in a [manifesto](https://sciroccoos.org/manifesto/), if you feel like reading it. In the meantime, **Scirocco 13 is ready**: you can [**download it from the site**](https://sciroccoos.org/#download), put it on a USB stick and take your time trying it, since the disk is not touched until you decide to install it. And if you then find something wrong, have an idea or feel like lending a hand, [GitHub](https://github.com/scirocco-os/scirocco) is the right place, even for lurkers.

<figure>

![A veranda with a white bench, oleanders and bougainvillea in bloom, and the sea on the horizon](./veranda.jpg)

<figcaption>That veranda in Torre Pali, with the sea in front of it.</figcaption>
</figure>
