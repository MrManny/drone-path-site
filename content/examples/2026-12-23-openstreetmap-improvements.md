---
title: "OpenStreetMap mapping with DJI drone footage"
date: "2026-12-23"
summary: "Using Drone Path CLI, OpenCode, Strata, and Qwen4 locally to cross-reference DJI Neo 2 footage against OpenStreetMap and find map improvements."
image:
  src: "/images/example-osm-drone-still.jpg"
  alt: "DJI Neo 2 aerial still of a detached farmhouse, gravel track, fence, meadow, and mixed woods annotated with simulated OpenStreetMap candidate tags"
  width: 1600
  height: 900
---

## Why map OpenStreetMap with drone footage

I have been a contributor to OpenStreetMap for over 16 years.
Sometimes, I sit down in the evening to add details from memory or notes.
Other times, I use [StreetComplete](https://streetcomplete.app/) during dog walks.

The data OpenStreetMap provides feeds into many other downstream products: services like Wikipedia and Mapbox, and games like Microsoft Flight Simulator and Infection Free Zone. Which is pretty dang cool.

And thanks to my DJI Neo 2, I now also have geotagged footage from above.
This is something I can feed directly into whichever AI interface is currently flavor of the month.

With the increasing capabilities of vision models and AI agents, we have come to an interesting point:
I can let Qwen4 dig through all my footage locally, verify it with fresh OpenStreetMap data, and find ways to improve it.

Oh, and as a bonus, I get some kickass drone footage.

By the way, DJI, if you want to sponsor me, let me know 😉
I'm always looking for an excuse to get an even more involved drone operating license.

## How the local workflow runs

This is something I run entirely locally. You can certainly also run it in Codex, Antigravity, etc. I just also liked to give Qwen4 a spin.

I have all my data in one giant folder that forms the workspace for my OpenCode instance.
OpenCode talks to my locally running [Strata](https://github.com/Niko1221/Strata),
which in turn runs Qwen4 (currently now the `qwen4-35b-a3b-gsq-rco-iq3_xxs` variant).
This folder also has two notable skills:

1. [the drone-path skill](https://github.com/MrManny/drone-path/blob/main/skills/drone-path/SKILL.md) from the GitHub repository
2. a hand-rolled skill describing how to download, extract, and parse OpenStreetMap data; avoiding Overpass here is key, otherwise we'd be hitting their API _way too much_

A session could begin with this prompt:

```md
Use the drone-path skill to review drone footage from the last 14 days and identify the top 10 improvements to OpenStreetMap across all scenes.
```

Naturally, you can add other concerns or constraints. Make it as simple or complex as you need or want it to be.
Maybe today you want to focus on forest leaf types? How about building details? Road surfaces?
The world's your oyster.

Then it starts looking at footage stills, cross-referencing identified details with downloaded OpenStreetMap data.

## What came out of one run

What comes out is a list of improvements that I then check manually (usually with provided stills from footage).
Right now, this verification won't change since I'd like my open data to be free from hallucinations.

In one recent sweep across eleven scenes and identified proposals such as:

- `roof:shape` and `building:levels` for closeby buildings
- `leaf_type` for several forest polygons, where late-autumn and winter shots made it easy to spot
- several road `surface` attributes
- unmapped small features such as wooden hunting stands (`amenity=hunting_stand`), trail gates and fences (`barrier=gate` / `barrier=fence`), a birch row (`natural=tree_row`), a waterfall (`natural=waterfall`), and a wooden wayside shrine (`historic=wayside_shrine`)

So I opened OpenStreetMap's iD editor and get to work, making the data available to all.

## What's next

OpenStreetMap sometimes has problem with stale data. Somebody correctly added something at some point, and years later, it doesn't exist in real life anymore, but it does still exist on OpenStreetMap.
