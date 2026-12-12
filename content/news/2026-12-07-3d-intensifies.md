---
title: "3D: now with more trees"
date: 2026-12-07
summary: "Drone Path 2.3.0 adds OpenStreetMap trees and forests to 3D flight replay and makes the Picture-in-Picture map movable and resizable."
image:
  src: /images/app-review-3d-trees.jpg
  alt: Drone Path Review showing autumn footage beside a 3D replay map with individual trees around a clearing
  width: 1440
  height: 900
---

Good news, everyone! The holidays are upon us.

To celebrate this occasion, trees are now also fetched alongside buildings.
Pretty cool, huh? Trees may take a while to show up in recently cached map tiles.
If you need them _now_, empty the cache folder for your operating system:

| Operating System | Cache folder                            |
| ---------------- | --------------------------------------- |
| Windows          | `%APPDATA%\drone-path\Cache\Cache_Data` |
| Linux            | `~/.config/drone-path/Cache/Cache_Data` |

You can grab [Drone Path 2.3.0 here](https://github.com/MrManny/drone-path/releases/tag/v2.3.0).
You can also resize and move the Picture-in-Picture (PiP) overlay to your heart's content.

There's a new app icon, which is 5% more pretty than the previous one.

Development and releases will probably slow down a little, largely because I already have
everything that I need in there. If there's something _you_ need, please let me know on the
[GitHub issue tracker](https://github.com/MrManny/drone-path/issues).

And before I go: shoutout to Cognition Labs. They have gifted me a $200 subscription
for Devin AI for two months, and I will absolutely use it.
Between all the other things I have (or had running previously), I really dig how Devin AI
handles project work, with Antigravity and Codex as my runners-up.

Little heads-up:
2.0.0 removed some rather bespoke rendering options. For now, Drone Path warns you and
ignores those arguments. The next version will reject them with an error.
