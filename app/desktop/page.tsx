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
  title: 'Free DJI Flight Archive & Map Overlay App',
  description:
    'Free, open-source desktop app for Windows and Linux: browse DJI flights on a map, replay in 3D, search by spot, and export overlays or GPX/KML tracks.',
  path: '/desktop/',
  ogDescription:
    'Browse DJI flights in the Desktop Archive, search with "What filmed here?", review footage beside a synchronized 2D or 3D flight map, and export H.264/H.265 overlays or GPX/KML tracks. Free for Windows and Linux.',
  image: {
    url: '/images/app-archive-workspace.jpg',
    width: 1600,
    height: 950,
    alt: 'Drone Path Desktop Archive with date-grouped flight rows and recording-start bubbles on a satellite map',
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
      'Choose File → Open folder… (or click Add folder…) to watch local or external folders. Clips are indexed into the same local SQLite database used by the CLI and MCP server. When a drive is unplugged, missing clips stay visible as Offline with dashed map tracks so you can still search flights and use "What filmed here?", then reconnect and click Rescan without re-indexing unchanged files.',
  },
  {
    question: 'Does it work with DJI Neo 2 footage?',
    answer:
      'Yes. The desktop app is tested with DJI Neo 2 recordings: open a clip to see its GPS flight path on a synchronized map, or add your footage folder to the Archive workspace to browse all flights on one map. Other DJI drones that embed CAM meta (DVTM) telemetry or write .SRT subtitle files should work too.',
  },
  {
    question: 'Which operating systems are supported?',
    answer:
      'Windows (NSIS installer or portable build) and Linux (AppImage). On macOS, use the drone-path CLI, which renders the same map overlays, track exports, and spatial archive.',
  },
  {
    question: 'Do I need to install FFmpeg?',
    answer:
      'No. The desktop app ships with FFmpeg and FFprobe. Map video export uses your installed Google Chrome or Microsoft Edge.',
  },
  {
    question: 'How do I add the flight map to my edit?',
    answer:
      'Choose File → Export map video to render an H.264 or H.265 map video with the same frame rate and frame count as your clip, then place it on a track above your footage in DaVinci Resolve, Final Cut Pro, or Premiere Pro. It stays in sync without manual alignment.',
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
              Drone Path is a free, open-source desktop app for Windows and Linux. It opens on a map of the flights in your watched folders. Find clips with &ldquo;What filmed here?&rdquo; and scrub frame by frame beside a 2D or 3D map in <strong>Review</strong>. Export map overlay videos or GPX, KML, and GeoJSON tracks.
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
              alt="Drone Path Desktop Archive with date-grouped flight rows and recording-start bubbles on a satellite map"
              width={1600}
              height={950}
            />
            <figcaption className="media-caption">
              Archive explorer: date-grouped flight rows beside a satellite map with persistent bubbles at each recording&apos;s first GPS position.
            </figcaption>
          </figure>
        </div>
      </section>

      <section className="section section-alt" aria-labelledby="archive-heading">
        <div className="container">
          <div className="section-header">
            <p className="section-kicker">Archive explorer · Updated in v2.5.0</p>
            <h2 id="archive-heading">Find recordings on the flight map</h2>
            <p>
              Add footage from local folders and external drives to one searchable library. Browse by location, play a recording from the map, or pick a spot and jump to the matching moment.
            </p>
          </div>

          <div className="split-block split-block-reverse">
            <figure className="media-figure">
              <ExpandableScreenshot
                src="/images/app-archive-point-search.jpg"
                alt="Satellite map with the bottom-docked “What filmed here?” tray showing ranked Shots and Recordings for a clicked spot"
                width={1600}
                height={950}
              />
              <figcaption className="media-caption">
                <strong>What filmed here?:</strong> Click any spot on the map to browse matching recordings or filter and sort continuous camera-view passes in the bottom tray&apos;s <strong>Recordings</strong> and <strong>Shots</strong> tabs.
              </figcaption>
            </figure>

            <div className="split-copy">
              <h3>&ldquo;What filmed here?&rdquo;, filters &amp; combined exports</h3>
              <p>
                Browse grouped flights on a Canvas map with Satellite or Topographic tiles. The map clusters clips as you zoom out and keeps start markers visible as you zoom in to see the tracks. Select a spot or track to open Review.
              </p>
              <ul className="feature-list">
                <li><strong>Recording starts:</strong> Bubbles mark each recording&apos;s first GPS position. Numbered bubbles zoom into nearby starts or open a chooser for starts that share a position.</li>
                <li><strong>Point-in-view search (updated in v2.5.0):</strong> Click any spot on the map (or aim the center crosshair with arrow keys and press Enter) to open the bottom-docked <strong>What filmed here?</strong> tray with <strong>Recordings</strong> and <strong>Shots</strong> tabs. Filter continuous camera passes by duration, motion, or smoothness, sort by duration, smoothness, or closest to center, hover or focus a match to preview its track section or camera footprint, and open an online shot in <strong>Review</strong> paused at the pass start on a zoomed timeline with the reference pin preserved.</li>
                <li><strong>Recording tags (v2.2.0):</strong> Tag recordings from the sidebar with suggestions as you type, then find them by typing a tag or clicking a tag chip. Pick several tags to show only recordings that have them all.</li>
                <li><strong>Hover previews (v2.2.0):</strong> Rest the pointer on or focus a flight or recording row to preview eight stills from the clip.</li>
                <li><strong>Flight filters:</strong> Filter by total flight duration, GPS availability, date range, location or folder, and the current map view, alongside filename search.</li>
                <li><strong>Offline drives &amp; combined export:</strong> Disconnected clips remain searchable as <strong>Offline</strong> dashed tracks. Export filtered flights as combined GPX, GeoJSON, KML, KMZ, or offline HTML maps with optional launch-area redaction, or open the selected flight&apos;s <strong>Export</strong> menu on the map for its track or a map video.</li>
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
            <p className="section-kicker">Review workspace</p>
            <h2 id="review-views-heading">Review footage with a 2D or 3D flight map</h2>
            <p>
              The flight trail appears as soon as the app reads the recording&apos;s telemetry. Playback can start while the map tiles are still loading.
            </p>
          </div>

          <div className="split-block split-block-reverse" style={{ marginBottom: '40px' }}>
            <figure className="media-figure">
              <ExpandableScreenshot
                src="/images/app-review-split.jpg"
                alt="Drone Path Review showing footage next to a synchronized 2D flight map, with a zoomed timeline, dynamic filmstrip stills, labeled shots, and telemetry lanes below"
                width={1440}
                height={900}
              />
              <figcaption className="media-caption">
                Split Review: video preview and resizable flight map above the zoomable timeline with dynamic filmstrip stills, altitude, speed, labeled shots, and target framing.
              </figcaption>
            </figure>

            <div className="split-copy">
              <h3>Side-by-side footage and live flight map</h3>
              <p>
                Open any clip directly or click <strong>Open in Review</strong> from the Archive to inspect your recording beside a synchronized flight map with a compact telemetry and zoom strip.
              </p>
              <ul className="feature-list">
                <li><strong>Zoomable Review timeline (v2.4.2, v2.5.0):</strong> Zoom and pan the timeline to inspect short sections with dynamic filmstrip stills while playback stays in place. Hover or focus a labeled shot segment for details, click to jump to its start, follow altitude and speed, check the <strong>Sharpness</strong> lane when analyzed, and track target framing in the <strong>Distance from frame center</strong> lane when opened from <strong>What filmed here?</strong>.</li>
                <li><strong>Click to seek (v2.1.0):</strong> Hover the flight path on the 2D map to see the playback time at the nearest point, then click to jump there.</li>
                <li><strong>Camera view (v2.4.0):</strong> Turn on <strong>Camera view</strong> on the Review map to draw the estimated camera footprint and sightline in split and Picture-in-Picture layouts, with a lightweight direction cue in 3D.</li>
                <li><strong>Live telemetry placement (v2.4.0):</strong> In the <strong>View</strong> menu, choose whether to show live telemetry outside the footage and map, on the map, or on the footage. The app remembers your choice after a restart.</li>
              </ul>
            </div>
          </div>

          <div className="split-block">
            <div className="split-copy">
              <h3>Full-frame footage with corner map overlay</h3>
              <p>
                In Review, choose <strong>View</strong> → <strong>Map layout</strong> → <strong>Picture-in-picture</strong> or press <kbd>P</kbd> to switch between split view and a corner map overlay. The map stays in sync as you play or scrub through the clip.
              </p>
              <p>
                New in v2.3.0: drag the overlay to move it, resize it from any edge or corner, and choose <strong>Reset PiP layout</strong> to restore it.
              </p>
              <p>
                Also new in v2.3.0: map credits sit in the playback bar below the video instead of covering the map, and the keyboard-accessible <strong>Map credits</strong> popover lists full credits for the active layers.
              </p>
            </div>

            <figure className="media-figure">
              <ExpandableScreenshot
                src="/images/app-review-overlay.jpg"
                alt="Drone Path Picture-in-Picture mode showing full-frame aerial video with a square flight map overlaid in the bottom-right corner"
                width={1440}
                height={900}
              />
              <figcaption className="media-caption">
                Picture-in-Picture keeps the live map in the corner of the footage.
              </figcaption>
            </figure>
          </div>

          <div className="split-block split-block-reverse" style={{ marginTop: '40px' }}>
            <figure className="media-figure">
              <ExpandableScreenshot
                src="/images/app-review-camera-view.jpg"
                alt="Drone Path Review showing the estimated camera view footprint and sightline on the 2D map beside the footage"
                width={1440}
                height={900}
              />
              <figcaption className="media-caption">
                <strong>Camera view (v2.4.0):</strong> the estimated camera footprint and sightline on the Review map, in sync with playback.
              </figcaption>
            </figure>

            <div className="split-copy">
              <h3>Camera view on the flight map</h3>
              <p>
                In v2.4.0, turn on <strong>Camera view</strong> to see the camera&apos;s estimated footprint and sightline on the 2D map in split view or Picture-in-Picture. The 3D map shows which way the camera was pointing.
              </p>
              <p>
                In the Archive, hover over a search result or move keyboard focus to it to preview its camera footprint. Open the match to bring the searched location into Review.
              </p>
            </div>
          </div>

          <div className="split-block" style={{ marginTop: '40px' }}>
            <div className="split-copy">
              <h3>3D flight replay</h3>
              <p>
                New in v2.0.0: choose <strong>3D</strong> on the Review map to see the flight from an aerial angle over satellite imagery and terrain.
              </p>
              <ul className="feature-list">
                <li><strong>Overview &amp; Follow cameras:</strong> Keep the camera on the drone as you play or scrub, then right-drag to orbit or tilt and scroll to zoom.</li>
                <li><strong>Ground-relative altitude:</strong> The app estimates altitude from the recording&apos;s telemetry to position the flight track over the terrain.</li>
                <li><strong>Buildings &amp; trees:</strong> Turn on <strong>Buildings &amp; trees</strong> to add OpenStreetMap buildings with heights and supported roof shapes, plus single trees, tree rows, and forests (new in v2.3.0). It is off by default and needs an internet connection, like the rest of 3D.</li>
              </ul>
            </div>

            <figure className="media-figure">
              <ExpandableScreenshot
                src="/images/app-review-3d-trees.jpg"
                alt="Drone Path Review player: forest footage beside a tilted, close 3D replay map with OpenStreetMap buildings and trees, with the flight timeline below"
                width={1440}
                height={900}
              />
              <figcaption className="media-caption">
                <strong>3D Review:</strong> footage beside a tilted 3D map of OpenStreetMap trees and buildings on real terrain, in sync with the timeline.
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      <section className="section section-alt" aria-labelledby="appearance-heading">
        <div className="container">
          <div className="section-header">
            <p className="section-kicker">Customization</p>
            <h2 id="appearance-heading">Preview the map before you export</h2>
            <p>
              Change the map style, camera mode, or on-screen readouts and see the result in a live 16:9 preview.
            </p>
          </div>

          <div className="card-grid-2">
            <figure className="media-figure">
              <ExpandableScreenshot
                src="/images/app-review-map-appearance.jpg"
                alt="Map appearance dialog showing a live 16:9 preview beside grouped controls for Satellite or Topographic style, trail color swatches, camera mode, and HUD chips"
                width={1440}
                height={900}
              />
              <figcaption className="media-caption">
                <strong>View → Map appearance…:</strong> Switch between Satellite and Topographic tiles, pick trail color presets or custom RGBA hex, toggle Overview vs. Follow camera, and select <span className="inline-code">HDG</span>/<span className="inline-code">ALT</span>/<span className="inline-code">SPD</span> chips—with the heading as a redesigned arrow or numeric degrees.
              </figcaption>
            </figure>

            <figure className="media-figure">
              <ExpandableScreenshot
                src="/images/app-export-form.jpg"
                alt="Export map video dialog showing an output preview beside width, height, codec, quality, and encoding preset options"
                width={1440}
                height={900}
              />
              <figcaption className="media-caption">
                <strong>File → Export map video… &amp; Export telemetry…:</strong> Encode full-recording H.264 or H.265 map videos at your chosen resolution and quality, or export <span className="inline-code">.gpx</span>, <span className="inline-code">.geojson</span>, <span className="inline-code">.kml</span>, <span className="inline-code">.kmz</span>, or <span className="inline-code">.telemetry.json</span> files byte-identical to the CLI.
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="shortcuts-heading">
        <div className="container">
          <div className="section-header">
            <p className="section-kicker">Keyboard &amp; accessibility</p>
            <h2 id="shortcuts-heading">Full keyboard control across Archive, Review, and menu bar</h2>
            <p>
              Every transport command, zoom step, Archive list row, split-view divider, and menu item is reachable from the keyboard.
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
                    <th scope="row"><kbd className="kbd">Left</kbd> / <kbd className="kbd">Right</kbd></th>
                    <td>Step backward or forward one frame</td>
                  </tr>
                  <tr>
                    <th scope="row"><kbd className="kbd">Shift+Left</kbd> / <kbd className="kbd">Shift+Right</kbd></th>
                    <td>Jump backward or forward one second</td>
                  </tr>
                  <tr>
                    <th scope="row"><kbd className="kbd">Home</kbd> / <kbd className="kbd">End</kbd></th>
                    <td>Jump to the start or end of the recording</td>
                  </tr>
                  <tr>
                    <th scope="row"><kbd className="kbd">Esc</kbd></th>
                    <td>Close an open menu or dialog</td>
                  </tr>
                  <tr>
                    <th scope="row"><kbd className="kbd">P</kbd></th>
                    <td>Toggle Picture-in-Picture corner map overlay</td>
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
                    <td>Move through recordings in the Archive clip list and open the selected online clip in Review</td>
                  </tr>
                  <tr>
                    <th scope="row">Arrow keys, <kbd className="kbd">Enter</kbd>, <kbd className="kbd">Esc</kbd></th>
                    <td>During <strong>What filmed here?</strong>, move the map under the center crosshair, search that spot, or leave search mode</td>
                  </tr>
                  <tr>
                    <th scope="row"><kbd className="kbd">Page Up</kbd> / <kbd className="kbd">Page Down</kbd>, <kbd className="kbd">0</kbd></th>
                    <td>Pan the focused Review timeline by one visible range, or press <kbd className="kbd">0</kbd> to fit the full recording</td>
                  </tr>
                  <tr>
                    <th scope="row"><kbd className="kbd">Left</kbd> / <kbd className="kbd">Right</kbd>, <kbd className="kbd">Home</kbd> / <kbd className="kbd">End</kbd></th>
                    <td>Resize the Review map pane when the split-view divider is focused (or switch Recordings and Shots tabs in the <strong>What filmed here?</strong> tray)</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </details>
        </div>
      </section>

      <FaqSection id="desktop-faq-heading" items={desktopFaq} alt />
    </>
  );
}
