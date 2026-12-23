export const dynamic = 'force-static';

const LLMS_FULL_TXT = `# Drone Path — Full Documentation Summary

> Local-first flight-path map overlays, spatial SQLite archive, and stdio Model Context Protocol (MCP) server for DJI drone recordings. MIT-licensed open-source software by Manuel Warum.

Website: https://dronepath.dev/
News: https://dronepath.dev/news/
Examples: https://dronepath.dev/examples/
Repository: https://github.com/MrManny/drone-path
Releases: https://github.com/MrManny/drone-path/releases
Full CLI Manual: https://github.com/MrManny/drone-path/blob/main/docs/user/cli.md

---

## Overview & Telemetry Extraction

Drone Path uses embedded DJI telemetry to render a flight map video with the same frame rate and frame count as the source recording. It uses recorded telemetry timestamps and leaves gaps in the flight path where telemetry is missing.

- **Embedded CAM meta (DVTM):** If the MP4 contains DJI's protobuf telemetry stream, Drone Path reads it directly. It extracts GPS coordinates, absolute altitude, 3-axis drone and gimbal orientation, drone yaw heading, and camera exposure settings per frame.
- **.SRT sidecar telemetry:** Automatically parses an adjacent \`.SRT\` subtitle telemetry file when no embedded CAM meta stream exists, computing heading from the GPS track and breaking lines cleanly across signal gaps.

### Platform Support

- **Desktop app:** Windows (NSIS / portable) and Linux (AppImage). Ships with bundled FFmpeg and FFprobe; video export uses system Google Chrome or Microsoft Edge.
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

- **Flight explorer (Updated in v2.5.0):** The app always opens on the archive map. Watch footage folders with \`Add folder…\` or \`File → Open folder…\`. The list groups flights by date and shows filenames, dates, whole-flight duration and distance, GPS status, and thumbnails. The Canvas map shows Satellite or Topographic tiles, clusters flights as you zoom out, and highlights flights on hover. Search by filename or tag and filter by flight duration, GPS availability, date range, location or folder, and the current map view. **Clear all** resets search and filters together. Tag recordings in the sidebar with autocomplete and click a tag chip to filter (choose several tags to require them all). Hover or focus a flight or recording row to see eight stills, or switch the list between **By date** and **No grouping**. Tracks from recordings on disconnected drives remain searchable and appear as dashed lines. **What filmed here?** docks along the bottom of the map with **Recordings** and **Shots** tabs so you can filter, sort (duration, smoothness, closest to center), and preview every continuous camera pass covering a landmark, then click a shot to open Review paused at the pass start on a zoomed timeline with the reference pin preserved. Export combined GPX, GeoJSON, KML, KMZ, or offline HTML maps with optional launch-area redaction. For a single flight, use its **Export** menu on the map to save its track or a map video.
- **3D flight replay (New in v2.0.0):** Switch the Review map to **3D** to follow the flight over EOxCloudless satellite imagery and Mapterhorn terrain with Overview and Follow cameras, ground-relative altitude, orbit/tilt/zoom controls, and an opt-in OpenStreetMap **Buildings & trees** overlay with supported roof shapes plus trees, tree rows, and forests as 3D trees on the terrain (trees new in v2.3.0). Needs an internet connection and WebGL; the 2D map stays available.
- **Zoomable Review timeline & map seeking (Updated in v2.4.2, v2.5.0):** Zoom and pan the Review timeline to inspect short sections with dynamic filmstrip stills while playback stays in place. Hover or focus labeled shot segments for details, click to jump to a shot's start, inspect altitude and speed, check the **Sharpness** lane when analyzed, and follow target framing in the **Distance from frame center** lane when opening from **What filmed here?**. Hover the 2D flight path to preview the nearest point's playback time and click to seek there. Rendered videos are unchanged.
- **Camera view (New in v2.4.0):** Turn on **Camera view** to see the estimated footprint and sightline on the 2D Review map in split view or Picture-in-Picture. The 3D map shows which way the camera was pointing. In Archive search, hover over a match or move keyboard focus to it to preview its footprint. Open the match to bring the searched location into Review.
- **Live telemetry placement (New in v2.4.0):** Choose **View → Live telemetry** in Review, then select **Outside footage and map** (default), **On map**, or **On footage**. The app remembers your choice after a restart. Map layout and appearance controls are in the **View** menu.
- **Split view & Picture-in-Picture (\`P\`):** Switch layouts with **View → Map layout** or \`P\`. Play, pause, and frame-by-frame scrubbing drive both footage and map from one timeline without waiting for tile warm-up. Drag the split-view divider to resize the map pane (or double-click to fit the video pane to its native aspect ratio). Move the PiP minimap by its top handle, resize it from any edge or corner, and restore it with **Reset PiP layout** (New in v2.3.0). Map credits sit in the playback bar below the video, with a keyboard-accessible **Map credits** popover listing full credits for the active layers (New in v2.3.0). Playback is always 1× and exports always cover the full recording (in/out points, loop playback, and the speed selector were removed in v2.0.0).
- **Compact readout strip:** Inline Speed and Altitude readouts appear by default when available, independently of export settings; placement is chosen with **View → Live telemetry**. The 2D zoom stepper supports \`auto-fit\` or pinned levels \`2\`–\`19\`. Fits windows down to \`1024×600\`.
- **Live map appearance preview (View → Map appearance…):** Switch between Satellite (Esri World Imagery) and Topographic (OpenTopoMap) tiles, trail color presets or custom RGBA hex, Overview vs. Follow camera, and \`HDG\`/\`ALT\`/\`SPD\` HUD chips, with the heading as a redesigned arrow or numeric degrees (New in v2.4.0).
- **Keyboard shortcuts:** \`Space\`/\`K\` (play/pause), \`Left\`/\`Right\` (1 frame), \`Shift+Left\`/\`Shift+Right\` (1 second), \`Home\`/\`End\`, \`Page Up\`/\`Page Down\` (pan focused timeline), \`0\` (fit focused timeline), \`Esc\` (close menus or dialogs), \`P\` (PiP), \`+\`/\`-\` (2D zoom 2–19 or 3D camera zoom), \`Ctrl+O\` (open), \`Alt\`/\`Alt+F\`/\`Alt+V\`/\`Alt+H\` (menu bar), plus \`Up\`/\`Down\`/\`Enter\` in the Archive list, arrow keys/\`Enter\`/\`Esc\` during **What filmed here?**, \`Left\`/\`Right\` to switch Recordings and Shots tabs in the tray, and \`Left\`/\`Right\`/\`Home\`/\`End\` on the focused split-view divider to resize the map pane.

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

### Spatial Archive (\`node:sqlite\`)

\`\`\`sh
# 1. Index a footage folder recursively (skips unchanged files and *_map.mp4 outputs)
drone-path archive scan /path/to/footage --recurse --json

# 2. Query clips grouped into inferred flights or ranked by kinematic shot smoothness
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
\`\`\`

- **Kinematic shot segmentation:** Classifies segments into \`takeoff\`, \`landing\`, \`hover\`, \`smooth-glide\`, \`orbit\`, \`gimbal-reveal\`, and \`reposition\` with smoothness scores from 0 to 1.
- **Sharpness timelines:** \`archive analyze-sharpness\` caches FFmpeg \`blurdetect\` scores (\`sampled\` 1/sec or \`every-frame\`) in SQLite; \`archive sharpness\` queries ranges offline or exports full NDJSON timelines.
- **3D camera gaze search:** Projects an approximate 75°×50° ground footprint from DVTM gimbal yaw and attitude.
- **Offline drive tracking:** Remembers indexed clips even when external drives are disconnected (\`offline\` vs. \`online\`).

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
- \`DRONE_PATH_MCP_ALLOW_OVERWRITE\` (Optional: \`1\` / \`true\`): Allow \`export_markers\` and \`render_map_video\` to overwrite existing files

### Safety Boundaries

- Archive queries filter results to clips inside the allowed roots.
- Tools cannot overwrite the archive SQLite database (or its \`-wal\`, \`-shm\`, and \`-journal\` files), and \`archive_get_sharpness\` (\`outPath\`) never overwrites existing files.
- \`render_map_video\` caps calls at 10 recordings.
- Diagnostics go to \`stderr\` with absolute filesystem paths redacted.

### Fourteen Exposed MCP Tools

1. \`archive_scan\`: Index MP4 folders into the SQLite archive (\`dirs\`, \`recurse?\`, \`prune?\`, \`limit?\`, \`offset?\`)
2. \`archive_list_clips\`: List matching indexed clips (\`bbox?\`, \`after?\`/\`afterMs?\`, \`before?\`/\`beforeMs?\`, \`minDistanceM?\`, \`availability?\`, \`segmentType?\`, \`minSmoothness?\`, \`tags?\`, \`limit?\` (default 100, up to 1000), \`offset?\`; results omit tracks)
3. \`archive_list_flights\`: List matching clips grouped into inferred flights (same filter fields as \`archive_list_clips\`)
4. \`archive_find_at_point\`: Find clips passing near or viewing a coordinate (\`lat\`, \`lon\`, \`radiusM?\`, \`includeGaze?\`)
5. \`archive_find_shots_at_point\`: Find continuous camera-view shot ranges covering a coordinate (\`lat\`, \`lon\`, \`minDurationSec?\`, \`segmentType?\`, \`minSmoothness?\`, \`sortBy?\` (\`duration\` | \`smoothness\` | \`closest-to-center\`), \`availability?\`, \`tags?\`, \`limit?\`, \`offset?\`)
6. \`archive_list_segments\`: List kinematic shot segments ordered by smoothness (same filter fields as \`archive_list_clips\`)
7. \`archive_tag_clip\`: Add tags to an indexed recording and return its current tags (\`clipPath\`, \`tags\`)
8. \`archive_untag_clip\`: Remove tags from an indexed recording and return its current tags (\`clipPath\`, \`tags\`)
9. \`archive_analyze_sharpness\`: Opt in to clip-wide sharpness analysis and cache the timeline in SQLite (\`videoPath\`, \`mode?\`, \`analysisWidth?\`, \`minEdgeCoverage?\`, \`force?\`)
10. \`archive_get_sharpness\`: Query stored sharpness timelines offline (bounded) or export full NDJSON (\`videoPath\`, \`mode?\`, \`startSec?\`, \`endSec?\`, \`limit?\`, \`offset?\`, \`outPath?\`)
11. \`clip_get_telemetry\`: Probe a clip and return telemetry summary, shot segments, and sampled track records (\`videoPath\`, \`includeSamples?\`, \`maxSamples?\` 1–2000)
12. \`clip_extract_keyframes\`: Extract JPEG keyframes, telemetry snapshots, and optional sharpness scores (\`videoPath\`, \`at\`, \`maxWidth?\`, \`outDir?\`, \`sharpness?\`)
13. \`export_markers\`: Write DaVinci Resolve CSV or FCPXML markers from explicit ranges or archive filters (\`outputPath\`, \`ranges?\` or \`filters?\`)
14. \`render_map_video\`: Render flight-path map overlay videos and optional tracks, max 10 inputs per call (\`inputs\`, \`style?\`, \`view?\`, \`zoom?\`, \`trailColor?\`, \`hud?\`, \`headingFormat?\`, \`codec?\`, \`quality?\`, \`trackOut?\`)
`;

export function GET() {
  return new Response(LLMS_FULL_TXT, {
    headers: {
      'Content-Type': 'text/markdown; charset=utf-8',
    },
  });
}
