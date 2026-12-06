import type { Metadata } from 'next';
import Link from 'next/link';
import { HeroContourBackdrop } from '../../components/Icons';
import { FaqSection, type FaqItem } from '../../components/Faq';
import { createPageMetadata } from '../../lib/metadata';

export const metadata: Metadata = createPageMetadata({
  title: 'DJI Telemetry Overlay & Flight Archive App for Windows & Linux (Free)',
  description:
    'Free, open-source desktop app with a flight explorer, synchronized Review player, and 3D flight replay for DJI footage. Browse flights on one map, search what filmed a spot, and export overlays or GPX/KML tracks.',
  path: '/desktop/',
  ogDescription:
    'Browse DJI flights in the Desktop Archive, search with "What filmed here?", review footage beside a synchronized 2D or 3D flight map, and export H.264/H.265 overlays or GPX/KML tracks. Free for Windows and Linux.',
  image: {
    url: '/images/app-archive-workspace.jpg',
    width: 1600,
    height: 950,
    alt: 'Drone Path Desktop Archive with date-grouped flight cards and recording-start bubbles on a satellite map',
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

export default function DesktopPage() {
  return (
    <>
      <section className="hero" aria-labelledby="desktop-heading">
        <HeroContourBackdrop />
        <div className="container hero-grid">
          <div>
            <h1 id="desktop-heading">
              Free DJI flight archive &amp; synchronized telemetry overlay app.
            </h1>
            <p className="hero-lead">
              The free, open-source Drone Path desktop app for Windows and Linux opens straight into a flight explorer and plays recordings in place with a frame-accurate <strong>Review</strong> player. Watch footage folders on a multi-flight map, find clips with &ldquo;What filmed here?&rdquo;, then scrub beside a live 2D or 3D map and export overlay videos or GPX, KML, and GeoJSON tracks.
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
            <div className="hero-command" role="region" aria-label="Run desktop app from source">
              <span className="hero-command-prompt" aria-hidden="true">$</span>
              <code>npm run build &amp;&amp; npm run app</code>
            </div>
          </div>

          <figure className="media-figure">
            <div className="media-frame">
              <img
                src="/images/app-archive-workspace.jpg"
                alt="Drone Path Desktop Archive with date-grouped flight cards and recording-start bubbles on a satellite map"
                width={1600}
                height={950}
              />
            </div>
            <figcaption className="media-caption">
              Archive explorer: date-grouped flight cards beside a satellite map with persistent bubbles at each recording&apos;s first GPS position.
            </figcaption>
          </figure>
        </div>
      </section>

      <section className="section section-alt" aria-labelledby="archive-heading">
        <div className="container">
          <div className="section-header">
            <p className="section-kicker">Archive explorer · Updated in v2.2.0</p>
            <h2 id="archive-heading">Search every flight on one map and jump straight to the shot</h2>
            <p>
              Bring footage from local folders and external drives into one searchable library. The app always opens on the map: browse flights by location, play a recording in place, and go straight from a spot on the map to the moment you filmed it.
            </p>
          </div>

          <div className="split-block split-block-reverse">
            <figure className="media-figure">
              <div className="media-frame">
                <img
                  src="/images/app-archive-point-search.jpg"
                  alt="Archive satellite map with recording-start bubbles and What filmed here search results ranking matching recordings"
                  width={1600}
                  height={950}
                />
              </div>
              <figcaption className="media-caption">
                <strong>What filmed here?:</strong> Click any spot on the map to rank recordings by camera footprint or track proximity in the <strong>Recordings at this spot</strong> popover.
              </figcaption>
            </figure>

            <div className="split-copy">
              <h3>&ldquo;What filmed here?&rdquo;, filters &amp; combined exports</h3>
              <p>
                Explore grouped flights on a Satellite or Topographic Canvas map that clusters clips at wide zoom and keeps small start bubbles visible as detailed tracks appear. Click any spot or track to jump into Review.
              </p>
              <ul className="feature-list">
                <li><strong>Recording starts:</strong> Bubbles mark each recording&apos;s first GPS position; recordings without GPS have none. Hover or Tab to highlight a start, then click or press Enter or Space to select it. Numbered bubbles zoom into nearby starts or open a chooser for starts that share a position.</li>
                <li><strong>Point-in-view search:</strong> Find clips that captured or flew near a spot, then jump to the matching moment in <strong>Review</strong> when the clip is available. From the keyboard, the arrow keys move the map under a center crosshair, Enter searches that spot, and Escape leaves.</li>
                <li><strong>Recording tags (v2.2.0):</strong> Tag recordings from the sidebar with suggestions from your archive as you type. Type a tag or click a tag chip to find recordings, and pick several tags to show only recordings that have them all.</li>
                <li><strong>Hover previews (v2.2.0):</strong> Hover or focus a flight card or recording row to preview eight stills from the clip, including cached previews of offline recordings.</li>
                <li><strong>Flight filters &amp; grouping:</strong> Filter by total flight duration, GPS availability, date range, location or folder, and the current map view, alongside filename and tag search. <strong>Clear all</strong> resets search and filters together. Choose <strong>By date</strong> or <strong>No grouping</strong> for the sidebar.</li>
                <li><strong>Offline drives &amp; combined export:</strong> Disconnected clips remain searchable as <strong>Offline</strong> dashed tracks. Export the current search and filters as combined GPX, GeoJSON, KML, KMZ, or offline HTML maps with optional launch-area redaction, or use the <strong>Export</strong> menu next to <strong>Open in Review</strong> for the selected flight&apos;s <strong>Flight track…</strong> or <strong>Map video…</strong>.</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="review-views-heading">
        <div className="container">
          <div className="section-header">
            <p className="section-kicker">Review workspace</p>
            <h2 id="review-views-heading">Instant open, split view, Picture-in-Picture, and 3D</h2>
            <p>
              As soon as a recording&apos;s telemetry is decoded, the flight trail draws immediately while map tiles stream on demand—playback never stalls waiting for tiles.
            </p>
          </div>

          <div className="split-block split-block-reverse" style={{ marginBottom: '40px' }}>
            <figure className="media-figure">
              <div className="media-frame">
                <img
                  src="/images/app-review-split.jpg"
                  alt="Drone Path Review showing footage next to a synchronized 2D flight map, with labeled shots and telemetry lanes below"
                  width={1440}
                  height={900}
                />
              </div>
              <figcaption className="media-caption">
                Split Review: video preview and resizable flight map above the timeline with altitude, speed, and labeled shots.
              </figcaption>
            </figure>

            <div className="split-copy">
              <h3>Side-by-side footage and live flight map</h3>
              <p>
                Open any clip directly or click <strong>Open in Review</strong> from the Archive to inspect your recording beside a synchronized flight map with a compact telemetry and zoom strip. Drag the divider to resize the map pane.
              </p>
              <ul className="feature-list">
                <li><strong>Review timeline (v2.1.0):</strong> Inspect altitude and speed as you scrub, or select a labeled shot to jump to its start. A sharpness lane appears when the recording has a saved archive analysis.</li>
                <li><strong>Click to seek (v2.1.0):</strong> Hover the flight path on the 2D map to see the playback time at the nearest point, then click to jump there. Zoom the 2D map with the mouse wheel.</li>
                <li><strong>Back to map:</strong> Opening a recording collapses the Archive sidebar. Back to map restores it and preserves your filters, selection, map viewport, and point-search results.</li>
                <li><strong>Full-recording playback:</strong> Playback runs at 1× and every export covers the whole recording, so overlays always line up with the source clip.</li>
              </ul>
            </div>
          </div>

          <div className="split-block">
            <div className="split-copy">
              <h3>Full-frame footage with corner map overlay</h3>
              <p>
                Use the Review map toolbar or press <kbd>P</kbd> to switch between split view and a corner map overlay. The map stays in sync as you play or scrub through the clip.
              </p>
              <ul className="feature-list">
                <li><strong>Live telemetry:</strong> Speed and altitude appear by default when available, independently of export settings. Hide them under <strong>View → Live telemetry</strong>.</li>
                <li><strong>Language-aware numbers (v2.2.0):</strong> Readouts, HUD chip values, timeline values, and coordinates follow the selected app language, for example &ldquo;2,5 km&rdquo; in German.</li>
                <li><strong>Compact window support:</strong> Workspaces and dialogs fit comfortably in smaller windows.</li>
                <li><strong>Bundled FFmpeg:</strong> Ships with FFmpeg and FFprobe; video export uses system Google Chrome or Microsoft Edge.</li>
              </ul>
            </div>

            <figure className="media-figure">
              <div className="media-frame">
                <img
                  src="/images/app-review-overlay.jpg"
                  alt="Drone Path Picture-in-Picture mode showing full-frame aerial video with a square flight map overlaid in the bottom-right corner"
                  width={1440}
                  height={900}
                />
              </div>
              <figcaption className="media-caption">
                Picture-in-Picture keeps the live map in the corner of the footage.
              </figcaption>
            </figure>
          </div>

          <div className="split-block split-block-reverse" style={{ marginTop: '40px' }}>
            <figure className="media-figure">
              <div className="media-frame">
                <img
                  src="/images/app-review-3d.jpg"
                  alt="Drone Path 3D flight replay showing drone footage beside the flight trail and OpenStreetMap buildings over satellite imagery and terrain"
                  width={1440}
                  height={900}
                />
              </div>
              <figcaption className="media-caption">
                <strong>3D Review:</strong> the flight trail and drone position over satellite imagery and real elevation, in sync with the footage.
              </figcaption>
            </figure>

            <div className="split-copy">
              <h3>3D flight replay</h3>
              <p>
                New in v2.0.0: choose <strong>3D</strong> on the Review map to see the flight from an aerial angle over satellite imagery and terrain. Switching between 2D and 3D keeps playback going.
              </p>
              <ul className="feature-list">
                <li><strong>Overview &amp; Follow cameras:</strong> Keep the camera on the drone as you play or scrub, then right-drag to orbit or tilt and scroll to zoom.</li>
                <li><strong>Ground-relative altitude:</strong> Altitude is estimated from the recording&apos;s telemetry so the track sits plausibly over the terrain.</li>
                <li><strong>Optional buildings:</strong> Turn on <strong>Buildings</strong> to add OpenStreetMap footprints with heights and supported roof shapes. It is off by default and needs an internet connection, like the rest of 3D.</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-alt" aria-labelledby="appearance-heading">
        <div className="container">
          <div className="section-header">
            <p className="section-kicker">Customization</p>
            <h2 id="appearance-heading">Live map appearance and deterministic export</h2>
            <p>
              Tune map styles, camera behavior, and HUD readouts beside a live 16:9 export preview before encoding.
            </p>
          </div>

          <div className="card-grid-2">
            <figure className="media-figure">
              <div className="media-frame">
                <img
                  src="/images/app-review-map-appearance.jpg"
                  alt="Map appearance dialog showing a live 16:9 preview beside grouped controls for Satellite or Topographic style, trail color swatches, camera mode, and HUD chips"
                  width={1180}
                  height={824}
                />
              </div>
              <figcaption className="media-caption">
                <strong>View → Map appearance…:</strong> Switch between Satellite and Topographic tiles, pick trail color presets or custom RGBA hex, toggle Overview vs. Follow camera, and select <span className="inline-code">HDG</span>/<span className="inline-code">ALT</span>/<span className="inline-code">SPD</span> chips.
              </figcaption>
            </figure>

            <figure className="media-figure">
              <div className="media-frame">
                <img
                  src="/images/app-export-form.jpg"
                  alt="Export map video dialog showing an output preview beside width, height, codec, quality, and encoding preset options"
                  width={1440}
                  height={900}
                />
              </div>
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
              Every transport command, zoom step, Archive list row, split-view divider, and menu item is reachable from the keyboard, paired with an offline user manual under <strong>Help → User manual</strong> and automatic updates for packaged releases.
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
                    <th scope="row"><kbd className="kbd">Left</kbd> / <kbd className="kbd">Right</kbd>, <kbd className="kbd">Home</kbd> / <kbd className="kbd">End</kbd></th>
                    <td>Resize the Review map pane when the split-view divider is focused</td>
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
