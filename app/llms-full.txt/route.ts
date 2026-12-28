export const dynamic = 'force-static';

const LLMS_FULL_TXT = `# Drone Path — Full Documentation Summary

> Local-first flight-path map overlays, spatial SQLite archive, and stdio Model Context Protocol (MCP) server for DJI drone recordings. MIT-licensed open-source software by Manuel Warum.

Website: https://dronepath.dev/
News: https://dronepath.dev/news/
Examples: https://dronepath.dev/examples/
Repository: https://github.com/MrManny/drone-path
Releases: https://github.com/MrManny/drone-path/releases
Full CLI Manual: https://github.com/MrManny/drone-path/blob/main/docs/user/cli.md
AI Agent Skill: https://github.com/MrManny/drone-path/blob/main/skills/drone-path/SKILL.md

---

## Overview & Telemetry Extraction

Drone Path uses embedded DJI telemetry to render a flight map video with the same frame rate and frame count as the source recording. It uses recorded telemetry timestamps and leaves gaps in the flight path where telemetry is missing.

- **Embedded CAM meta (DVTM):** If the MP4 contains DJI's protobuf telemetry stream, Drone Path reads it directly. It extracts GPS coordinates, absolute altitude, 3-axis drone and gimbal orientation, drone yaw heading, and camera exposure settings per frame.
- **.SRT sidecar telemetry:** Automatically parses an adjacent \`.SRT\` subtitle telemetry file when no embedded CAM meta stream exists, computing heading from the GPS track and breaking lines cleanly across signal gaps.

### Platform Support

- **Desktop app:** Windows (NSIS / portable) and Linux (AppImage). Ships with bundled FFmpeg and FFprobe; map videos render locally with native Canvas. Offline user manual localized in English, German, and Spanish.
- **CLI & spatial archive:** Windows, Linux, and macOS on Node.js 24 or 26 with bundled FFmpeg & FFprobe.
- **MCP server:** Windows, Linux, and macOS over stdio JSON-RPC 2.0.

### Supported Output & Export Formats

- \`.mp4\`: H.264 or H.265 flight-path map overlay videos matched to source frame rate
- \`.gpx\`: GPX 1.1 flight tracks for mapping and GIS software
- \`.geojson\`: GeoJSON MultiLineString tracks for web maps and spatial scripts
- \`.kml\` / \`.kmz\`: KML 2.2 and compressed KMZ tracks for Google Earth
- \`.json\`: Per-frame telemetry documents covering position, attitude, and exposure (\`telemetry-json.schema.json\`)
- \`.html\`: Standalone offline Leaflet archive maps with optional launch-zone redaction
- \`.csv\`: DaVinci Resolve timeline markers generated from detected shot segments
- \`.fcpxml\`: Final Cut Pro 1.10 XML timeline markers and asset clips

---

## Desktop App (https://dronepath.dev/desktop/)

Archive and synchronized flight-map review player for Windows and Linux:

- **Recording-start bubbles:** Small halos remain visible as map clusters expand into tracks. Each bubble marks the recording's first GPS position; recordings without GPS have none. Hover or Tab to highlight a start, then click or press Enter or Space to select it. Numbered bubbles zoom into nearby starts or open a recording chooser for coincident starts.

- **Atlas workspace (Redesigned in v2.6.0):** The app opens in **Atlas** with a persistent **Folders** popover across all modes, a non-blocking indexing status strip (OK, No GPS, Error counts with expandable warnings), compact two-line flight rows, custom flight names, and an Atlas toolbar with search, sort, availability pills, **Sync with map**, and a floating **Filters** popover (duration, GPS, date range, location/folder, current map view). Tag recordings with autocomplete, click tag chips to require multiple tags, and hover or focus a row for eight preview stills. **Landmark Shots** lets you click any map point to drop a pin, toggle per-pass **Camera view cones**, and browse keyframe pass cards sorted by **Centered**, **Smoothest**, or **Longest** (with offline placeholders and 250 m proximity fallback for \`.SRT\` clips).
- **DJI photos (v2.8.0):** Atlas indexes JPEG and DNG metadata alongside MP4 videos. Filter by **Photos** or **Videos**. Zoom in to see individual photo locations. Player displays JPEGs beside their GPS position, not DNG images.
- **Unified Player & Map Studio (Redesigned in v2.6.0):** Opening a video enters **Player** with a flight clip switcher breadcrumb, responsive **Side-by-Side**, **PiP**, and **Hidden** map layouts (\`M\` / \`P\`), offline metadata mode for disconnected drives, **Save Still Frame**, a zoomable timeline with consistent motion icons, opt-in **Sharpness** analysis, and a **Distance from frame center** lane when opened from **Landmark Shots**, plus collapsible **Shots** (DaVinci Resolve CSV, Final Cut Pro FCPXML, telemetry JSON) and **Map Studio** inspectors. Inside **Map Studio**, save reusable \`.dronepath.json\` presets, live-preview basemap, camera, zoom, trail color, and HUD settings (\`Arrow\` or \`Degrees\` heading), export sidecar tracks (\`.gpx\`, \`.kml\`, \`.kmz\`, \`.geojson\`), and run single-clip or whole-flight sequential batch renders with per-clip progress, safe cancellation, and failed-item retry.
- **Share & Connect (New in v2.6.0):** Export **All flights**, **Current Atlas filter**, **By tag**, or **Selected flights** to GPX, GeoJSON, KML, KMZ, or standalone HTML web maps with a live **Hide Takeoff & Landing Zones** launch-privacy preview (0–250 m slider, default 0 m, 50 m recommended, inline warning when all points are redacted, and automatic camera-cone disabling while redaction is active). In **Connect AI Assistants**, manage persistent **Allowed Folders** with safety guardrails and copy one-click JSON Config or Codex setup snippets backed by the bundled offline MCP launcher.
- **3D flight replay & Camera view:** Switch the Player map to **3D** to follow the flight over EOxCloudless satellite imagery and Mapterhorn terrain with Overview and Follow cameras, ground-relative altitude, orbit/tilt/zoom controls, and an opt-in OpenStreetMap **Buildings & trees** overlay. Turn on **Camera view** to draw the estimated ground footprint and sightline on the 2D map (direction cue in 3D). Choose **View → Live telemetry** to place live Speed and Altitude readouts below the map toolbar, on the map, or on the footage.
- **Keyboard shortcuts:** \`Space\`/\`K\` (play/pause), \`Left\`/\`Right\` or \`,\`/\`.\` (1 frame), \`Shift+Left\`/\`Shift+Right\` (1 second), \`[\`/\`]\` (previous/next shot), \`Home\`/\`End\`, \`Page Up\`/\`Page Down\` (pan focused timeline), \`0\` (fit focused timeline), \`Esc\` (close menus/dialogs or clear Landmark Shots pin), \`M\` (cycle layout), \`P\` (PiP), \`+\`/\`-\` (2D zoom 2–19 or 3D camera zoom), \`Ctrl+O\` (open), \`Alt\`/\`Alt+F\`/\`Alt+V\`/\`Alt+H\` (menu bar), plus \`Up\`/\`Down\`/\`Enter\` in Atlas, arrow keys/\`Enter\`/\`Esc\` in **Landmark Shots**, and \`Left\`/\`Right\`/\`Home\`/\`End\` on the split-view divider.

---

## CLI & Spatial Archive (https://dronepath.dev/cli/)

Quick start:
\`\`\`sh
npx drone-path "my-flight.mp4" --style topo --hud heading,alt,speed
\`\`\`

### Render Examples

\`\`\`sh
# Default render: satellite map, growing trail, writes out/flight_map.mp4
drone-path "flight.mp4"

# Topographic map with heading, altitude, and speed HUD chips + custom RGBA trail
drone-path "flight.mp4" --style topo --hud heading,alt,speed --trail-color "#e63946cc"

# Batch render a folder incrementally with NDJSON machine output
drone-path ./footage --recurse --skip-existing --json
\`\`\`

Options can also live in a \`.dronepath.json\` config file discovered upward from the working directory.

### Selected CLI Flags and Defaults

- \`--out-dir\`, \`--out-suffix\` (defaults: \`out\`, \`_map\`): Output directory and filename suffix (\`<basename>_map.mp4\`)
- \`--width\`, \`--height\` (defaults: \`768\` × \`768\`): Output canvas dimensions in pixels (rounded down to even)
- \`--style\`, \`--trail-color\` (default: \`satellite\`): Map tiles (\`satellite\` or \`topo\`) and RGB/RGBA hex trail color
- \`--view\`, \`--zoom\`, \`--zoom-out\` (defaults: \`follow\`, \`0\`, \`1\`): Camera mode (\`follow\` or \`overview\`), fixed zoom (\`0\` = auto-fit), and pull-back
- \`--hud\` (default: \`heading\`): Comma-separated HUD chips (\`heading,alt,speed\`) or \`none\`
- \`--heading-format\` (default: \`arrow\`, New in v2.4.0): Heading readout as a directional \`arrow\` or numeric \`degrees\` (for example \`135°\`), in the preview and exported map video
- \`--codec\`, \`--quality\`, \`--preset\` (defaults: \`h264\`, \`high\`, \`medium\`): Encoder (\`h264\`/\`h265\`), quality (\`near-lossless\` to \`low\`), and speed
- \`--track-out <file>\`: Write a flight track alongside the render (\`.gpx\`, \`.geojson\`, \`.kml\`, \`.kmz\`, or \`.json\`)

### Keyframe Extraction & Sharpness Scoring

\`\`\`sh
drone-path extract-frame "flight.mp4" --at 2.5,f90 --max-width 640 --sharpness --json
\`\`\`

Extracts JPEG frames at exact seconds (\`2.5\`) or 0-based frame numbers (\`f90\`) using fast input seeking. With \`--json\`, each entry returns dimensions and the nearest telemetry snapshot (\`lat\`, \`lon\`, \`altRelM\`, \`altAbsM\`, \`speedMps\`, \`headingDeg\`, gimbal angles, ISO, and shutter). Adding \`--sharpness\` scores decoded grayscale luminance via FFmpeg \`blurdetect\` before JPEG encoding (\`sharpnessScore\`, \`edgeCoverage\`, \`analyzer\`).

### Video Contact Sheets

\`\`\`sh
drone-path contact-sheet "flight.mp4" --cols 4 --rows 3 --tile-width 480 --json
\`\`\`

Generates a tiled JPEG contact sheet across a clip or time range (\`--from\`, \`--to\`) in a single FFmpeg pass using fast input seeking, with configurable grid dimensions (\`--cols\`, \`--rows\`), \`--tile-width\`, optional timestamp overlays (\`--no-timestamps\` to omit), and \`--out\`.

### Spatial Archive (\`node:sqlite\`)

Use \`--media-type photo\`, \`video\`, or \`all\` (default) for searches and map or track exports. Geotagged photos become GPX waypoints or GeoJSON and KML points.

\`\`\`sh
# 1. Index a footage folder recursively (skips unchanged files and *_map.mp4 outputs)
drone-path archive scan /path/to/footage --recurse --json

# 2. List photos, group recordings by flight, or filter videos by shot smoothness
drone-path archive list --media-type photo --json
drone-path archive list --group-by flight
drone-path archive list --segment-type smooth-glide --min-smoothness 0.8 --json

# 3. Opt in to clip-wide sharpness timeline analysis and query offline
drone-path archive analyze-sharpness "flight.mp4" --json
drone-path archive sharpness "flight.mp4" --start-sec 5 --end-sec 20 --json

# 4. Tag a recording and find clips by tag
drone-path archive tag add "flight.mp4" "Golden hour"
drone-path archive list --tag "golden hour" --json

# 5. Find clips passing within 250 m of a coordinate, or continuous camera-view passes covering a landmark
drone-path archive near 46.62,14.31 --radius 250 --include-gaze --json
drone-path archive shots-at 46.7554,14.4532 --min-duration 4 --min-smoothness 0.8 --sort closest-to-center --json

# 6. Export NLE markers, standalone HTML maps, or launch-redacted combined tracks
drone-path archive export-markers shots.csv --segment-type smooth-glide
drone-path archive export-map flights.html --include-gaze --redact-launch 150
drone-path archive export-tracks flights.gpx --redact-launch 150
drone-path archive export-tracks photos.gpx --media-type photo
\`\`\`

- **Kinematic shot segmentation:** Classifies segments into \`takeoff\`, \`landing\`, \`hover\`, \`smooth-glide\`, \`orbit\`, \`gimbal-reveal\`, and \`reposition\` with smoothness scores from 0 to 1.
- **Sharpness timelines:** \`archive analyze-sharpness\` caches FFmpeg \`blurdetect\` scores (\`sampled\` 1/sec or \`every-frame\`) in SQLite; \`archive sharpness\` queries ranges offline or exports full NDJSON timelines.
- **3D camera gaze search:** Projects an approximate 75°×50° ground footprint from DVTM gimbal yaw and attitude.
- **Offline drive tracking:** Remembers indexed clips even when external drives are disconnected (\`offline\` vs. \`online\`).

### AI Agent Skill

Drop [\`skills/drone-path/SKILL.md\`](https://github.com/MrManny/drone-path/blob/main/skills/drone-path/SKILL.md) into an agent's skills folder for task-oriented archive, keyframe, telemetry, and render workflows. It prefers connected MCP tools when configured and works out of the box with no separate Drone Path install via \`npx drone-path@latest\` (Node.js 24+, FFmpeg bundled).

---

## MCP Server (https://dronepath.dev/mcp/)

The Model Context Protocol server runs locally and uses JSON-RPC 2.0 over stdio. Raw 4K footage stays on your disk.

### Sample Client Configuration

\`\`\`json
{
  "mcpServers": {
    "drone-path": {
      "command": "npx",
      "args": [
        "-y",
        "drone-path",
        "mcp",
        "--allow-root",
        "/path/to/drone-footage"
      ]
    }
  }
}
\`\`\`

### Server Options & Environment Variables

- \`--allow-root <dir...>\` (Required): One or more existing directories confining all tool inputs and outputs (verified canonically via \`realpath\` after resolving symlinks and \`..\` segments)
- \`--archive-db <path>\` (Optional): Override the default per-user SQLite archive database path
- \`DRONE_PATH_MCP_ALLOW_OVERWRITE\` (Optional: \`1\` / \`true\`): Allow \`clip_extract_keyframes\`, \`clip_extract_contact_sheet\`, \`export_markers\`, and \`render_map_video\` to overwrite existing files

### Safety Boundaries

- Archive queries filter results to clips inside the allowed roots.
- Tools cannot overwrite the archive SQLite database (or its \`-wal\`, \`-shm\`, and \`-journal\` files), and \`archive_get_sharpness\` (\`outPath\`) never overwrites existing files.
- \`render_map_video\` caps calls at 10 recordings.
- Diagnostics go to \`stderr\` with absolute filesystem paths redacted.

### Fifteen Exposed MCP Tools

Set \`mediaType\` to \`photo\`, \`video\`, or \`all\` in archive searches. For photos, omit segment and smoothness filters. Pass the JPEG or DNG path in \`videoPath\` to \`clip_get_telemetry\`.

1. \`archive_scan\`: Index MP4 videos and DJI photos (JPEG/DNG) in SQLite (\`dirs\`, \`recurse?\`, \`prune?\`, \`limit?\`, \`offset?\`)
2. \`archive_list_clips\`: List matching indexed videos and photos (\`bbox?\`, \`after?\`/\`afterMs?\`, \`before?\`/\`beforeMs?\`, \`minDistanceM?\`, \`availability?\`, \`mediaType?\`, \`segmentType?\`, \`minSmoothness?\`, \`tags?\`, \`limit?\` (default 100, up to 1000), \`offset?\`; results omit tracks)
3. \`archive_list_flights\`: List matching videos and photos grouped into inferred flights, including custom flight names (same filter fields as \`archive_list_clips\`)
4. \`archive_find_at_point\`: Find videos or photos taken near or looking at a coordinate (\`lat\`, \`lon\`, \`radiusM?\`, \`includeGaze?\`, \`mediaType?\`)
5. \`archive_find_shots_at_point\`: Find video passes or photos showing a coordinate (\`lat\`, \`lon\`, \`minDurationSec?\`, \`segmentType?\`, \`minSmoothness?\`, \`sortBy?\` (\`duration\` | \`smoothness\` | \`closest-to-center\`), \`availability?\`, \`mediaType?\`, \`tags?\`, \`limit?\`, \`offset?\`)
6. \`archive_list_segments\`: List video segments by smoothness (same filters as \`archive_list_clips\`, except \`mediaType: "photo"\` is not supported)
7. \`archive_tag_clip\`: Add tags to an indexed recording and return its current tags (\`clipPath\`, \`tags\`)
8. \`archive_untag_clip\`: Remove tags from an indexed recording and return its current tags (\`clipPath\`, \`tags\`)
9. \`archive_analyze_sharpness\`: Opt in to clip-wide sharpness analysis and cache the timeline in SQLite (\`videoPath\`, \`mode?\`, \`analysisWidth?\`, \`minEdgeCoverage?\`, \`force?\`)
10. \`archive_get_sharpness\`: Query stored sharpness timelines offline (bounded) or export full NDJSON (\`videoPath\`, \`mode?\`, \`startSec?\`, \`endSec?\`, \`limit?\`, \`offset?\`, \`outPath?\`)
11. \`clip_get_telemetry\`: Read video or photo telemetry, including shot segments for videos (\`videoPath\`, \`includeSamples?\`, \`maxSamples?\` 1–2000)
12. \`clip_extract_keyframes\`: Extract JPEG keyframes, telemetry snapshots, and optional sharpness scores (\`videoPath\`, \`at\`, \`maxWidth?\`, \`outDir?\`, \`sharpness?\`)
13. \`clip_extract_contact_sheet\`: Generate a tiled JPEG contact sheet with optional timestamp labels and per-tile metadata (\`videoPath\`, \`fromSec?\`, \`toSec?\`, \`cols?\`, \`rows?\`, \`tileWidth?\`, \`timestamps?\`, \`outPath?\`)
14. \`export_markers\`: Write DaVinci Resolve CSV or FCPXML markers from explicit ranges or archive filters (\`outputPath\`, \`ranges?\` or \`filters?\`)
15. \`render_map_video\`: Render flight-path map overlay videos and optional tracks, max 10 inputs per call (\`inputs\`, \`style?\`, \`view?\`, \`zoom?\`, \`trailColor?\`, \`hud?\`, \`headingFormat?\`, \`codec?\`, \`quality?\`, \`trackOut?\`)
`;

export function GET() {
  return new Response(LLMS_FULL_TXT, {
    headers: {
      'Content-Type': 'text/markdown; charset=utf-8',
    },
  });
}
