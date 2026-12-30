import type { Metadata } from 'next';
import Link from 'next/link';
import { HeroContourBackdrop } from '../../components/Icons';
import { ExpandableScreenshot } from '../../components/ExpandableScreenshot';
import { FaqSection, type FaqItem } from '../../components/Faq';
import {
  createBreadcrumbJsonLd,
  createPageMetadata,
  serializeJsonLd,
} from '../../lib/metadata';

export const metadata: Metadata = createPageMetadata({
  absoluteTitle: 'Free DJI Flight Replay & Map Overlay App | Drone Path',
  description:
    'Free Windows and Linux app for DJI footage: replay video beside a 2D/3D flight map, render flight-path overlays, find landmark shots, and export combined tracks.',
  path: '/desktop/',
  image: {
    url: '/images/app-archive-workspace.jpg',
    width: 1600,
    height: 950,
    alt: 'Atlas listing three DJI photos and two videos beside a satellite map with photo thumbnails',
  },
});

const desktopFaq: FaqItem[] = [
  {
    question: 'Is the desktop app free?',
    answer:
      'Yes. The Drone Path desktop app is free and open source under the MIT license. Download the Windows installer, Windows portable build, or Linux AppImage from GitHub Releases.',
  },
  {
    question: 'How does the Desktop Archive work with external drives?',
    answer:
      'Open Folders in the top bar (or choose File → Open folder…) to watch local or external folders. Clips are indexed into the same local SQLite database used by the CLI and MCP server. When a drive is unplugged, missing clips stay visible as Offline with dashed map tracks so you can still search flights, browse Landmark Shots, and open offline metadata in Player, then reconnect and click Rescan without re-indexing unchanged files.',
  },
  {
    question: 'Does it work with DJI Neo 2 footage?',
    answer:
      'Yes. The desktop app is tested with DJI Neo 2 recordings: open a clip in Player to see its GPS flight path on a synchronized map, or add your footage folder in Atlas to browse all flights on one map. Other DJI drones that embed CAM meta (DVTM) telemetry or write .SRT subtitle files should work too.',
  },
  {
    question: 'Which operating systems are supported?',
    answer:
      'Windows (NSIS installer or portable build) and Linux (AppImage). On macOS, use the drone-path CLI, which renders the same map overlays, track exports, and spatial archive.',
  },
  {
    question: 'Do I need to install FFmpeg?',
    answer:
      'No. The desktop app ships with FFmpeg and FFprobe. Map videos render locally with native Canvas.',
  },
  {
    question: 'How do I add the flight map to my edit?',
    answer:
      'Open Map Studio in Player (or choose File → Export map video…) to render an H.264 or H.265 map video for a single clip or a whole flight with the same frame rate and frame count as your source footage, then drop it onto a track above your video in DaVinci Resolve, Final Cut Pro, or Premiere Pro.',
  },
];

const desktopBreadcrumbJsonLd = createBreadcrumbJsonLd([
  { name: 'Home', path: '/' },
  { name: 'Desktop app', path: '/desktop/' },
]);

export default function DesktopPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd(desktopBreadcrumbJsonLd),
        }}
      />
      <section className="hero" aria-labelledby="desktop-heading">
        <HeroContourBackdrop />
        <div className="container hero-grid">
          <div>
            <h1 id="desktop-heading">
              Free DJI flight archive &amp; synchronized telemetry overlay app.
            </h1>
            <p className="hero-lead">
              Drone Path is a free, open-source desktop app for Windows and Linux built around three modes: <strong>Atlas</strong> to browse flights and find <strong>Landmark Shots</strong>, <strong>Player</strong> to scrub beside a synchronized 2D or 3D map and render overlays in <strong>Map Studio</strong>, and <strong>Share &amp; Connect</strong> to export combined tracks or wire up AI assistants.
            </p>
            <div className="cta-row">
              <a
                href="https://github.com/MrManny/drone-path/releases"
                className="btn btn-primary"
                target="_blank"
                rel="noopener noreferrer"
              >
                Download from GitHub Releases
              </a>
              <Link href="/cli/" className="btn btn-secondary">
                Compare with CLI
              </Link>
            </div>
          </div>

          <figure className="media-figure">
            <ExpandableScreenshot
              src="/images/app-archive-workspace.jpg"
              alt="Atlas listing three DJI photos and two videos beside a satellite map with photo thumbnails"
              width={1600}
              height={950}
            />
            <figcaption className="media-caption">
              Atlas groups photos and videos into flights by time and location. Each thumbnail marks where the drone took the photo.
            </figcaption>
          </figure>
        </div>
      </section>

      <section className="section section-alt" aria-labelledby="archive-heading">
        <div className="container">
          <div className="section-header">
            <p className="section-kicker">Atlas · Map-first refresh in v3.0.0</p>
            <h2 id="archive-heading">Find photos and videos on the map</h2>
            <p>
              Add footage from local folders and external drives, then manage watched folders from the <strong>Folders</strong> popover in the top bar. Preview flights by thumbnail, filter from one unified popover, or click any empty spot on the map to find every pass that framed a landmark.
            </p>
          </div>

          <div className="split-block" style={{ marginBottom: '40px' }}>
            <figure className="media-figure">
              <ExpandableScreenshot
                src="/images/app-review-photo.jpg"
                alt="Player showing a JPEG of rolling hills beside the unified Map and Telemetry right rail"
                width={1440}
                height={900}
                loading="lazy"
              />
              <figcaption className="media-caption">
                A photo pin marks the drone’s position, not the subject. Switch to the <strong>Telemetry</strong> tab to inspect camera metadata or export the photo’s track.
              </figcaption>
            </figure>

            <div className="split-copy">
              <h3>Browse photos and export photo tracks</h3>
              <p>
                Add a folder of DJI JPEGs, DNGs, and MP4s. Browse photos by thumbnail in the Atlas flight list, filter by <strong>Photos</strong> in the <strong>Filters</strong> popover, and zoom in to see individual thumbnails on the map. Open a JPEG in <strong>Player</strong> to inspect the full image beside its <strong>Map</strong> and <strong>Telemetry</strong> tabs (preserving gimbal roll, ISO, and shutter time). Atlas indexes DNG metadata, while Player needs a JPEG to display the image.
              </p>
              <p>
                Export a photo&apos;s position, altitude, and gimbal angles directly from Player as GPX, GeoJSON, KML, or KMZ, or export photo locations across your archive from <strong>Share &amp; Connect</strong>. Photos taken without a GPS lock are indexed cleanly as <code>no-gps</code> instead of appearing at <code>0, 0</code>.
              </p>
            </div>
          </div>

          <div className="split-block split-block-reverse">
            <figure className="media-figure">
              <ExpandableScreenshot
                src="/images/app-archive-point-search.jpg"
                alt="Atlas Landmark Shots rail showing ranked camera-gaze pass cards beside a satellite map with an orange coordinate pin and camera view cone"
                width={1600}
                height={950}
              />
              <figcaption className="media-caption">
                <strong>Landmark Shots:</strong> Click any empty spot on the Atlas map to drop a pin, toggle <strong>Camera view cones</strong>, and browse keyframe pass cards sorted by <strong>Centered</strong>, <strong>Smoothest</strong>, or <strong>Longest</strong>.
              </figcaption>
            </figure>

            <div className="split-copy">
              <h3>Map-first Atlas, Landmark Shots &amp; unified filters</h3>
              <p>
                Atlas keeps the flight list synced to the current map view by default (<strong>Show all</strong> turns this off) and shows preview thumbnails right in the list plus a collapsible preview above the map readout. Drag the divider to resize the list.
              </p>
              <ul className="feature-list">
                <li><strong>Landmark Shots:</strong> Click any empty spot on the map (or aim the center reticle with arrow keys and press Enter) to open <strong>Landmark Shots</strong>, toggle per-pass <strong>Camera view cones</strong>, and browse keyframe pass cards sorted by <strong>Centered</strong>, <strong>Smoothest</strong>, or <strong>Longest</strong>—with offline placeholders and 250 m proximity fallback for <code>.SRT</code> clips.</li>
                <li><strong>Custom flight names:</strong> Name flights directly in Atlas and see those names across search, map readouts, Player breadcrumbs, Share &amp; Connect pickers, CLI, and MCP queries.</li>
                <li><strong>Unified Filters popover:</strong> Search by filename, flight name, or tag with autocomplete, and open the <strong>Filters</strong> popover for media type (<strong>All</strong> / <strong>Videos</strong> / <strong>Photos</strong>), availability (<strong>All</strong> / <strong>Online</strong> / <strong>Offline</strong>), duration, date range, GPS, and location filters.</li>
                <li><strong>Recording tags &amp; preview thumbnails:</strong> Tag recordings with autocomplete, click tag chips to require multiple tags, and click any thumbnail to open the recording.</li>
                <li><strong>Offline drives &amp; split Open/Export button:</strong> Disconnected clips stay searchable as <strong>Offline</strong> dashed tracks. Select a flight on the map to use the split <strong>Open</strong> button to open it in Player or export a track/map video, or switch to <a href="#share-connect-heading">Share &amp; Connect</a> for multi-flight exports.</li>
              </ul>
              <p>
                The same local SQLite archive also powers the <Link href="/cli/">CLI</Link> and{' '}
                <Link href="/mcp/">MCP server</Link> for AI assistants.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="review-views-heading">
        <div className="container">
          <div className="section-header">
            <p className="section-kicker">Player workspace · Unified right rail in v3.0.0</p>
            <h2 id="review-views-heading">Review footage beside a 2D or 3D flight map</h2>
            <p>
              Open a recording from Atlas (or press <kbd>Ctrl+O</kbd>) to enter <strong>Player</strong> with a flight clip switcher breadcrumb, responsive map layouts, playback controls directly below the video, and a unified right rail gathering <strong>Map</strong>, <strong>Shots</strong>, and <strong>Studio</strong> (or <strong>Map</strong> and <strong>Telemetry</strong> for photos).
            </p>
          </div>

          <div className="split-block split-block-reverse" style={{ marginBottom: '40px' }}>
            <figure className="media-figure">
              <ExpandableScreenshot
                src="/images/app-review-split.jpg"
                alt="Drone Path Player in Side-by-Side layout showing footage next to the unified Map, Shots, and Studio right rail, with filmstrip stills, labeled shot segments, and altitude, speed, and sharpness lanes below"
                width={1440}
                height={900}
              />
              <figcaption className="media-caption">
                <strong>Player Side-by-Side:</strong> Video preview and resizable right rail (<strong>Map</strong>, <strong>Shots</strong>, <strong>Studio</strong>) above the unified timeline with filmstrip stills, consistent motion icons, telemetry curves, and opt-in sharpness analysis.
              </figcaption>
            </figure>

            <div className="split-copy">
              <h3>Side-by-side footage, unified timeline &amp; Shots tab</h3>
              <p>
                Switch clips within a flight from the Player breadcrumb, capture frames with <strong>Save Still Frame</strong>, or switch to the <strong>Shots</strong> tab in the right rail to export DaVinci Resolve CSV, Final Cut Pro FCPXML, and telemetry JSON.
              </p>
              <ul className="feature-list">
                <li><strong>Zoomable unified timeline:</strong> Zoom and pan with dynamic filmstrip stills, consistent motion icons, hover/focus shot details, opt-in <strong>Analyze Sharpness</strong>, and a <strong>Distance from frame center</strong> lane when opened from <strong>Landmark Shots</strong>.</li>
                <li><strong>On-map controls &amp; click to seek:</strong> Switch <strong>2D</strong>/<strong>3D</strong>, toggle <strong>Camera view</strong>, and step zoom directly on the map. Hover the 2D flight path to preview playback time and click to jump there.</li>
                <li><strong>Camera view:</strong> Turn on <strong>Camera view</strong> on the Player map to draw the estimated camera footprint and sightline in Side-by-Side and PiP layouts, with a direction cue in 3D.</li>
                <li><strong>Live telemetry placement:</strong> In the <strong>View</strong> menu, place live Speed and Altitude readouts on the map, on the footage, or hide them.</li>
              </ul>
            </div>
          </div>

          <div className="split-block">
            <div className="split-copy">
              <h3>Full-frame footage with Picture-in-Picture or Hidden map</h3>
              <p>
                Use the layout button in the right-rail header (or <strong>View → Map layout</strong>), press <kbd>M</kbd> to cycle <strong>Side-by-Side → PiP → Hidden</strong>, or press <kbd>P</kbd> to jump straight to Picture-in-Picture. The map stays in sync as you play or scrub.
              </p>
              <p>
                Drag the PiP overlay by its handle to move it, resize it from any edge or corner, and click the reset button to restore its default position and size.
              </p>
              <p>
                Map provider credits sit in the playback bar below the video instead of covering the map, with a keyboard-accessible <strong>Map credits</strong> popover listing full credits for the active layers.
              </p>
            </div>

            <figure className="media-figure">
              <ExpandableScreenshot
                src="/images/app-review-overlay.jpg"
                alt="Drone Path Player in Picture-in-Picture mode showing full-frame aerial video with a movable square flight map overlaid on the right"
                width={1440}
                height={900}
              />
              <figcaption className="media-caption">
                Picture-in-Picture keeps the live map floating beside full-frame footage without obscuring the timeline.
              </figcaption>
            </figure>
          </div>

          <div className="split-block split-block-reverse" style={{ marginTop: '40px' }}>
            <figure className="media-figure">
              <ExpandableScreenshot
                src="/images/app-review-camera-view.jpg"
                alt="Drone Path Player showing the estimated camera footprint and sightline on the 2D map beside the footage"
                width={1440}
                height={900}
              />
              <figcaption className="media-caption">
                <strong>Camera view:</strong> the estimated camera footprint and sightline on the 2D Player map, in sync with playback.
              </figcaption>
            </figure>

            <div className="split-copy">
              <h3>Camera view on the flight map</h3>
              <p>
                Turn on <strong>Camera view</strong> to see the camera&apos;s estimated footprint and sightline on the 2D map in Side-by-Side or Picture-in-Picture. The 3D map shows which way the camera was pointing.
              </p>
              <p>
                In Atlas <strong>Landmark Shots</strong>, toggle <strong>Camera view cones</strong> or hover a pass card to preview its ground footprint, then open the match in Player with the reference pin preserved.
              </p>
            </div>
          </div>

          <div className="split-block" style={{ marginTop: '40px' }}>
            <div className="split-copy">
              <h3>3D flight replay</h3>
              <p>
                Choose <strong>3D</strong> on the Player map to see the flight from an aerial angle over satellite imagery and terrain.
              </p>
              <ul className="feature-list">
                <li><strong>Overview &amp; Follow cameras:</strong> Keep the camera on the drone as you play or scrub, then right-drag to orbit or tilt and scroll to zoom.</li>
                <li><strong>Ground-relative altitude:</strong> The app estimates altitude from the recording&apos;s telemetry to position the flight track over the terrain.</li>
                <li><strong>Buildings &amp; trees:</strong> Turn on <strong>Buildings &amp; trees</strong> to add OpenStreetMap buildings with heights and supported roof shapes, plus single trees, tree rows, and forests. It is off by default and needs an internet connection, like the rest of 3D.</li>
              </ul>
            </div>

            <figure className="media-figure">
              <ExpandableScreenshot
                src="/images/app-review-3d-trees.jpg"
                alt="Drone Path Player showing autumn forest footage beside a tilted 3D replay map with trees above the timeline"
                width={1440}
                height={900}
              />
              <figcaption className="media-caption">
                <strong>3D Player:</strong> footage beside a tilted 3D map with OpenStreetMap trees on real terrain, in sync with the timeline.
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      <section className="section section-alt" aria-labelledby="appearance-heading">
        <div className="container">
          <div className="section-header">
            <p className="section-kicker">Map Studio</p>
            <h2 id="appearance-heading">Style the live map and batch-render overlays inside Player</h2>
            <p>
              Switch to the <strong>Studio</strong> tab in Player&apos;s right rail right beside your synchronized footage. Save reusable <span className="inline-code">.dronepath.json</span> presets, tweak basemaps and HUD chips live, and render one clip or a whole flight without leaving Player.
            </p>
          </div>

          <div className="card-grid-2">
            <figure className="media-figure">
              <ExpandableScreenshot
                src="/images/app-review-map-appearance.jpg"
                alt="Player with the docked Map Studio inspector open showing Presets, Satellite or Topographic basemap, Follow or Overview camera, trail color swatches, and HUD controls"
                width={1440}
                height={900}
              />
              <figcaption className="media-caption">
                <strong>Map Studio → Presets &amp; Appearance:</strong> Save reusable <span className="inline-code">.dronepath.json</span> presets, switch Satellite and Topographic basemaps, choose Follow or Overview camera, pick trail color swatches or custom RGBA hex, and toggle <span className="inline-code">Heading</span> (arrow or degrees), <span className="inline-code">Altitude</span>, and <span className="inline-code">Speed</span> HUD chips.
              </figcaption>
            </figure>

            <figure className="media-figure">
              <ExpandableScreenshot
                src="/images/app-export-form.jpg"
                alt="Player with the docked Map Studio inspector scrolled to Export showing Size, Quality and Codec, Output folder, Sidecar flight track, and Render Map Video"
                width={1440}
                height={900}
              />
              <figcaption className="media-caption">
                <strong>Map Studio → Export &amp; Batch Queue:</strong> Render H.264 or H.265 map videos for a single clip or a whole flight sequentially with per-clip progress, safe cancellation, failed-item retry, and optional sidecar <span className="inline-code">.gpx</span>, <span className="inline-code">.kml</span>, <span className="inline-code">.kmz</span>, or <span className="inline-code">.geojson</span> tracks.
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="share-connect-heading">
        <div className="container">
          <div className="section-header">
            <p className="section-kicker">Share &amp; Connect</p>
            <h2 id="share-connect-heading">Export combined tracks and connect AI assistants</h2>
            <p>
              Switch to <strong>Share &amp; Connect</strong> in the top bar to export multi-flight tracks or standalone HTML maps with a live map preview, or configure local MCP access for AI assistants.
            </p>
          </div>

          <div className="split-block split-block-reverse">
            <figure className="media-figure">
              <ExpandableScreenshot
                src="/images/app-share-connect.jpg"
                alt="Share and Connect workspace showing a live satellite map preview of all flights beside GPX, GeoJSON, KML, KMZ, and standalone HTML web map export controls"
                width={1600}
                height={950}
              />
              <figcaption className="media-caption">
                <strong>Share &amp; Connect:</strong> Preview your selected flights live on the map before exporting combined GPX, GeoJSON, KML, KMZ, or a standalone HTML web map with optional camera view cones.
              </figcaption>
            </figure>

            <div className="split-copy">
              <h3>Multi-flight exports &amp; one-click MCP setup</h3>
              <ul className="feature-list">
                <li><strong>Flexible export scopes:</strong> Export <strong>All flights</strong>, the <strong>Current Atlas filter</strong>, <strong>By tag</strong>, or <strong>Selected flights</strong> to GPX, GeoJSON, KML, KMZ, or a standalone interactive HTML map (with <strong>Offline-only</strong> and <strong>Camera view cones</strong> options).</li>
                <li><strong>Full flight tracks:</strong> Exports always include the full track, including takeoff and landing points, so review files before sharing them publicly.</li>
                <li><strong>Connect AI Assistants:</strong> Manage persistent <strong>Allowed Folders</strong> with built-in safety guardrails and copy ready-to-paste JSON Config or Codex setup snippets backed by the bundled offline MCP launcher, plus example prompts.</li>
              </ul>
              <p>
                Learn more about the 15 local tools exposed to Claude Desktop, Cursor, and Codex on the{' '}
                <Link href="/mcp/">MCP server page</Link>.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-alt" aria-labelledby="shortcuts-heading">
        <div className="container">
          <div className="section-header">
            <p className="section-kicker">Keyboard &amp; accessibility</p>
            <h2 id="shortcuts-heading">Full keyboard control across Atlas, Player, and menu bar</h2>
            <p>
              Every transport command, zoom step, Atlas flight row, Landmark Shots reticle, split-view divider, and menu item is reachable from the keyboard.
            </p>
          </div>

          <details className="table-disclosure">
            <summary id="desktop-shortcuts-summary">Keyboard shortcuts</summary>
            <div className="table-scroll" role="region" aria-label="Desktop app keyboard shortcuts" tabIndex={0}>
              <table className="spec-table" aria-labelledby="desktop-shortcuts-summary">
                <thead>
                  <tr>
                    <th scope="col">Keys</th>
                    <th scope="col">Action</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <th scope="row"><kbd className="kbd">Space</kbd> / <kbd className="kbd">K</kbd></th>
                    <td>Play or pause playback</td>
                  </tr>
                  <tr>
                    <th scope="row"><kbd className="kbd">Left</kbd> / <kbd className="kbd">Right</kbd> or <kbd className="kbd">,</kbd> / <kbd className="kbd">.</kbd></th>
                    <td>Step backward or forward one frame</td>
                  </tr>
                  <tr>
                    <th scope="row"><kbd className="kbd">Shift+Left</kbd> / <kbd className="kbd">Shift+Right</kbd></th>
                    <td>Jump backward or forward one second</td>
                  </tr>
                  <tr>
                    <th scope="row"><kbd className="kbd">[</kbd> / <kbd className="kbd">]</kbd></th>
                    <td>Jump to the previous or next detected shot segment</td>
                  </tr>
                  <tr>
                    <th scope="row"><kbd className="kbd">Home</kbd> / <kbd className="kbd">End</kbd></th>
                    <td>Jump to the start or end of the recording</td>
                  </tr>
                  <tr>
                    <th scope="row"><kbd className="kbd">Esc</kbd></th>
                    <td>Close an open menu or dialog, or clear an active Landmark Shots pin</td>
                  </tr>
                  <tr>
                    <th scope="row"><kbd className="kbd">M</kbd> / <kbd className="kbd">P</kbd></th>
                    <td>Cycle Player map layout (Side-by-Side → PiP → Hidden) or toggle Picture-in-Picture</td>
                  </tr>
                  <tr>
                    <th scope="row"><kbd className="kbd">+</kbd> / <kbd className="kbd">-</kbd></th>
                    <td>Step the 2D map zoom one level (levels 2 to 19), or zoom the 3D replay camera</td>
                  </tr>
                  <tr>
                    <th scope="row"><kbd className="kbd">Ctrl+O</kbd></th>
                    <td>Open a drone recording (works even in empty workspace or while typing)</td>
                  </tr>
                  <tr>
                    <th scope="row"><kbd className="kbd">Alt</kbd>, <kbd className="kbd">Alt+F</kbd>, <kbd className="kbd">Alt+V</kbd>, <kbd className="kbd">Alt+H</kbd></th>
                    <td>Open the menu bar or jump directly to File, View, or Help</td>
                  </tr>
                  <tr>
                    <th scope="row"><kbd className="kbd">Up</kbd> / <kbd className="kbd">Down</kbd>, <kbd className="kbd">Enter</kbd></th>
                    <td>Move through recordings in the Atlas flight list and open the selected online clip in Player</td>
                  </tr>
                  <tr>
                    <th scope="row">Arrow keys, <kbd className="kbd">Enter</kbd>, <kbd className="kbd">Esc</kbd></th>
                    <td>In <strong>Landmark Shots</strong>, pan the map under the center reticle, search that spot, or clear the pin</td>
                  </tr>
                  <tr>
                    <th scope="row"><kbd className="kbd">Page Up</kbd> / <kbd className="kbd">Page Down</kbd>, <kbd className="kbd">0</kbd></th>
                    <td>Pan the focused Player timeline by one visible range, or press <kbd className="kbd">0</kbd> to fit the full recording</td>
                  </tr>
                  <tr>
                    <th scope="row"><kbd className="kbd">Left</kbd> / <kbd className="kbd">Right</kbd>, <kbd className="kbd">Home</kbd> / <kbd className="kbd">End</kbd></th>
                    <td>Resize the Player map pane when the split-view divider is focused (or switch <strong>Flights</strong> and <strong>Landmark Shots</strong> tabs in Atlas)</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </details>
        </div>
      </section>

      <FaqSection id="desktop-faq-heading" items={desktopFaq} />
    </>
  );
}
