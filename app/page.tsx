import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import styles from './page.module.css';
import { ExpandableScreenshot } from '../components/ExpandableScreenshot';
import {
  ArrowRightIcon,
  GitHubIcon,
  MonitorIcon,
  ServerIcon,
  TerminalIcon,
} from '../components/Icons';
import { FaqSection, type FaqItem } from '../components/Faq';

export const metadata: Metadata = {
  alternates: {
    canonical: '/',
  },
};

const homeFaq: FaqItem[] = [
  {
    question: 'Is Drone Path free?',
    answer:
      'Yes. Drone Path is free, open-source software released under the MIT license. The desktop app, the CLI, and the MCP server all run locally, with no account, subscription, or watermark.',
  },
  {
    question: 'How do I get GPS data out of a DJI video?',
    answer:
      'Run npx drone-path "my-flight.mp4" --track-out my-flight.gpx (the track is written alongside the rendered map video), or open the clip in the desktop app and choose File → Export telemetry. Drone Path reads the GPS telemetry embedded in the MP4 (DJI CAM meta / DVTM) or the matching .SRT subtitle file and writes GPX, KML, KMZ, GeoJSON, or per-frame JSON.',
  },
  {
    question: 'Which DJI drones does it work with?',
    answer:
      'Drone Path is tested with DJI Neo 2 footage. Other DJI drones that embed CAM meta (DVTM) telemetry in the MP4 or write a .SRT subtitle telemetry file should work too; please report results on GitHub. To get .SRT files, enable video captions or subtitles in the DJI Fly camera settings before you fly.',
  },
  {
    question: 'Can I use the map overlay in DaVinci Resolve, Final Cut Pro, or Premiere Pro?',
    answer:
      'Yes. Every rendered map video matches the source clip\'s exact frame rate and frame count, so it drops onto a second video track in any editor without drift. Drone Path can also export detected shots as DaVinci Resolve CSV or Final Cut Pro FCPXML timeline markers.',
  },
  {
    question: 'Does my footage get uploaded anywhere?',
    answer:
      'No. Telemetry extraction, rendering, and the footage archive all run on your own computer. Only map tiles (Esri World Imagery or OpenTopoMap) are downloaded while rendering.',
  },
];

const softwareJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: 'Drone Path',
  softwareVersion: '2.4.0',
  applicationCategory: 'MultimediaApplication',
  operatingSystem:
    'Windows, Linux (Desktop app); Windows, Linux, macOS (CLI and MCP server)',
  isAccessibleForFree: true,
  offers: {
    '@type': 'Offer',
    price: '0',
    priceCurrency: 'USD',
  },
  license: 'https://opensource.org/licenses/MIT',
  url: 'https://dronepath.dev/',
  downloadUrl: 'https://github.com/MrManny/drone-path/releases',
  codeRepository: 'https://github.com/MrManny/drone-path',
  author: {
    '@type': 'Person',
    name: 'Manuel Warum',
    url: 'https://github.com/MrManny',
  },
  screenshot: [
    'https://dronepath.dev/images/app-archive-workspace.jpg',
    'https://dronepath.dev/images/app-archive-point-search.jpg',
    'https://dronepath.dev/images/app-review-3d-trees.jpg',
    'https://dronepath.dev/images/app-review-split.jpg',
    'https://dronepath.dev/images/example-map-satellite.jpg',
    'https://dronepath.dev/images/example-map-topo-hud.jpg',
  ],
  featureList: [
    'Extract GPS telemetry from DJI videos: embedded CAM meta (DVTM) and .SRT subtitle files',
    'Frame-accurate satellite and topographic flight-path map overlay videos for DJI footage',
    'Convert DJI telemetry to GPX, KML, KMZ, GeoJSON, and per-frame JSON tracks',
    'Desktop flight explorer with multi-flight map, point-in-view search, duration/GPS/date/location filters, and offline drive support',
    'Recording tags with autocomplete in the Desktop Archive, CLI, and MCP server, plus hover previews of archived clips',
    'Desktop Review timeline with altitude, speed, and labeled shots, plus click-to-seek on the 2D flight path',
    'Estimated camera view footprint and sightline on the Desktop Review map, with footprint previews in Archive point-in-view search',
    '3D flight replay over satellite imagery and terrain with Overview and Follow cameras and optional OpenStreetMap buildings and trees',
    'FFmpeg blurdetect keyframe and clip-wide sharpness scoring cached in SQLite',
    'DaVinci Resolve CSV and Final Cut Pro FCPXML timeline marker export',
    'Local Model Context Protocol (MCP) server with 13 tools so AI assistants like Claude and Cursor can search and cull your drone footage',
  ],
  description:
    'Free, open-source tool that extracts GPS telemetry from DJI drone videos, renders synchronized flight-path map overlay videos, exports GPX/KML/GeoJSON tracks, organizes footage in a visual Desktop Archive, replays flights in 3D, scores shot sharpness, and connects AI agents over Model Context Protocol.',
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(softwareJsonLd).replace(/</g, '\\u003c'),
        }}
      />

      <section className={styles.hero} aria-labelledby="hero-heading">
        <Image
          className={styles.heroImage}
          src="/images/example-source-frame.jpg"
          alt=""
          fill
          sizes="100vw"
          loading="eager"
          fetchPriority="high"
        />
        <div className={`${styles.editorialWidth} ${styles.heroContent}`}>
          <h1 id="hero-heading">
            <span>Free, open-source</span>{' '}
            <span>flight-path map overlays</span>{' '}
            <span>for DJI drone videos.</span>
          </h1>
          <p>
            Turn GPS data from your DJI videos or .SRT files into map overlays that stay in sync with your footage. Find past flights in the Desktop Archive and export their tracks. All processing happens on your computer.
          </p>
          <div className={`cta-row ${styles.heroActions}`}>
            <a
              href="https://github.com/MrManny/drone-path/releases"
              className="btn btn-primary"
              target="_blank"
              rel="noopener noreferrer"
            >
              Download latest release
            </a>
            <a
              href="https://github.com/MrManny/drone-path"
              className={`btn btn-secondary ${styles.heroSecondary}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              <GitHubIcon size={17} />
              <span>View on GitHub</span>
            </a>
          </div>
        </div>
      </section>

      <section className={`${styles.editorialWidth} ${styles.demo}`} aria-labelledby="outputs-heading">
        <div className={styles.editorialCopy}>
          <p className="section-kicker">Map rendering</p>
          <h2 id="outputs-heading">Seen from above</h2>
          <p>
            Render your flight path from telemetry over Esri satellite imagery or OpenTopoMap terrain. Export the result as a map video for your edit.
          </p>
        </div>
        <figure className={styles.demoFigure}>
          <div className={styles.featureMedia}>
            <video
              src="/videos/footage-map-demo.mp4"
              poster="/images/footage-map-demo-poster.jpg"
              width={1200}
              height={432}
              controls
              muted
              playsInline
              preload="none"
              aria-label="DJI footage near Hochosterwitz Castle alongside a satellite map with a growing flight trail, heading, altitude, and speed"
            />
          </div>
          <figcaption className={styles.featureCaption}>
            DJI footage near Hochosterwitz Castle, Austria (left), next to the synchronized satellite map video rendered by Drone Path (right).
          </figcaption>
        </figure>
      </section>

      <section className={`${styles.editorialWidth} ${styles.archive}`} aria-labelledby="desktop-archive-heading">
        <div className={styles.archiveIntro}>
          <div className={`${styles.editorialCopy} ${styles.archiveCopy}`}>
            <p className="section-kicker">Desktop Archive App (Windows, Linux)</p>
            <h2 id="desktop-archive-heading">Browse every flight on one map and jump straight to the shot</h2>
            <p>
              Turn local folders or external drives into a visual, searchable flight library.
            </p>
            <Link href="/desktop/#archive-heading" className={`card-link ${styles.archiveCta}`}>
              <span>Explore Desktop Archive</span>
              <ArrowRightIcon />
            </Link>
          </div>

          <figure className={styles.archiveFigure}>
            <ExpandableScreenshot
              frameClassName={styles.featureMedia}
              src="/images/app-archive-point-search.jpg"
              alt="Archive satellite map with recording-start bubbles and What filmed here search results ranking matching recordings"
              width={1600}
              height={950}
              loading="lazy"
            />
            <figcaption className={styles.featureCaption}>
              Point-in-view search: click any landmark with <strong>What filmed here?</strong> to see every clip that captured or flew past it and jump straight to that second in Review.
            </figcaption>
          </figure>
        </div>

        <div className={`split-copy ${styles.archiveDetails}`}>
          <div>
            <h3>Multi-flight map</h3>
            <p>
              Add watched folders and explore date-grouped flight rows beside a fast Canvas map with automatic zoom clustering, hover highlighting, and offline drive tracking. Small start bubbles stay visible as you zoom in, marking each recording&apos;s first GPS position.
            </p>
          </div>
          <ul className="feature-list">
            <li><strong>Point-in-view search:</strong> Click any spot on the map with <em>What filmed here?</em> to rank clips by camera footprint or track proximity and open Review at that exact second.</li>
            <li><strong>Flight filters:</strong> Narrow flights by total duration, GPS availability, date range, location or folder, and the current map view.</li>
            <li><strong>Combined exports:</strong> Save filtered flights as GPX, GeoJSON, KML, KMZ, or offline HTML maps with optional launch-area redaction.</li>
          </ul>
        </div>
      </section>

      <section className={`section section-alt ${styles.whatsNew}`} aria-labelledby="whats-new-heading">
        <div className="container">
          <h2 id="whats-new-heading">What&apos;s new?</h2>
          <div className={styles.highlights}>
            <div className={styles.featured}>
              <div>
                <h3>See what the camera saw <span className={styles.version}>v2.4.0</span></h3>
                <p>
                  Turn on Camera view in Desktop Review to draw the estimated camera footprint and sightline on the 2D map in split and Picture-in-Picture layouts, with a lightweight direction cue in 3D. Archive point-in-view search now previews each match&apos;s footprint, and hands the searched point into Review.
                </p>
              </div>
              <div>
                <h3>Live telemetry where you want it <span className={styles.version}>v2.4.0</span></h3>
                <p>
                  Show Review live telemetry outside the footage and map, on the map, or on the footage from the View menu, remembered across restarts. Review controls consolidated into the header and a dedicated Map menu.
                </p>
              </div>
              <div>
                <h3>Heading in degrees <span className={styles.version}>v2.4.0</span></h3>
                <p>
                  Pick a numeric Degrees heading readout or the clearer redesigned arrow in Map appearance, or pass --heading-format degrees on the CLI; the choice applies to both preview and exported map videos.
                </p>
              </div>
            </div>
            <ul className={styles.secondary}>
              <li><strong>3D buildings and forests</strong> <span className={styles.version}>v2.0.0 · v2.3.0</span> – Replay flights in 3D over satellite imagery and terrain with OpenStreetMap buildings, trees, and forests.</li>
              <li><strong>Movable Picture-in-Picture map</strong> <span className={styles.version}>v2.3.0</span> – Drag the corner map anywhere over the footage and resize it from any edge or corner.</li>
              <li><strong>Recording tags</strong> <span className={styles.version}>v2.2.0</span> – Label recordings in Desktop, the CLI, or MCP, then filter by one or several tags.</li>
              <li><strong>Review timeline</strong> <span className={styles.version}>v2.1.0</span> – Follow altitude, speed, and labeled shots alongside your footage, then select a shot to jump to its start.</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="telemetry-heading">
        <div className="container">
          <div className="section-header">
            <p className="section-kicker">Telemetry extraction</p>
            <h2 id="telemetry-heading">Extract GPS telemetry straight from DJI videos</h2>
            <p>
              Drone Path decodes GPS position, altitude, drone and gimbal orientation, and camera settings straight from your recordings without inventing timestamps or interpolating over telemetry dropouts. Tested with DJI Neo 2 footage.
            </p>
          </div>

          <div className="card-grid-2">
            <article className={styles.feature}>
              <h3>GPS data embedded in the MP4 (CAM meta / DVTM)</h3>
              <p>
                Reads DJI&apos;s embedded telemetry stream (protobuf CAM meta, also called DVTM) directly from the MP4 file when present—extracting GPS coordinates, absolute altitude, 3-axis body and gimbal attitude, drone yaw heading, and camera exposure settings per frame.
              </p>
            </article>

            <article className={styles.feature}>
              <h3>DJI .SRT subtitle telemetry</h3>
              <p>
                Automatically parses the matching <span className="inline-code">.SRT</span> subtitle file DJI writes next to your video when no embedded telemetry stream exists, computing heading from the GPS track and breaking lines cleanly across signal gaps.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="section section-alt" aria-labelledby="map-examples-heading">
        <div className="container">
          <div className="section-header">
            <h2 id="map-examples-heading">Satellite and topographic map examples</h2>
          </div>
          <div className="card-grid-2">
            <figure className="media-figure">
              <ExpandableScreenshot
                src="/images/example-map-satellite.jpg"
                alt="Rendered 768 by 768 satellite map video frame showing the growing coral flight trail and drone heading arrow"
                width={768}
                height={768}
                loading="lazy"
              />
              <figcaption className="media-caption">
                Esri satellite map
              </figcaption>
            </figure>

            <figure className="media-figure">
              <ExpandableScreenshot
                src="/images/example-map-topo-hud.jpg"
                alt="Rendered topographic map video frame with heading, altitude, and speed HUD readout chips along the bottom"
                width={768}
                height={768}
                loading="lazy"
              />
              <figcaption className="media-caption">
                OpenTopoMap map
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="pillars-heading">
        <div className="container">
          <div className="section-header">
            <p className="section-kicker">Three interfaces, one core</p>
            <h2 id="pillars-heading">Review, script, or connect to AI agents</h2>
            <p>
              All three interfaces share the same deterministic telemetry parser, spatial math, and video rendering engine.
            </p>
          </div>

          <div className="card-grid-3">
            <article className={styles.feature}>
              <div className={styles.featureIcon} aria-hidden="true">
                <MonitorIcon />
              </div>
              <h3>Desktop app</h3>
              <p>
                An Electron workspace for Windows and Linux: watched folders on a multi-flight map, &ldquo;What filmed here?&rdquo; search, synchronized split, Picture-in-Picture, or 3D review, and full-recording export.
              </p>
              <Link href="/desktop/" className="card-link">
                <span>Explore desktop app</span>
                <ArrowRightIcon />
              </Link>
            </article>

            <article className={styles.feature}>
              <div className={styles.featureIcon} aria-hidden="true">
                <TerminalIcon />
              </div>
              <h3>CLI &amp; spatial archive</h3>
              <p>
                A scriptable command-line tool for Windows, Linux, and macOS (Node.js 24+) for batch map rendering, converting DJI telemetry to GPX or KML, keyframe and sharpness timeline analysis, and a searchable footage library.
              </p>
              <div className={`hero-command ${styles.quickStart}`} role="region" aria-label="Quick start command">
                <span className="hero-command-prompt" aria-hidden="true">$</span>
                <code>npx drone-path &quot;my-flight.mp4&quot;</code>
              </div>
              <Link href="/cli/" className="card-link">
                <span>Explore CLI &amp; archive</span>
                <ArrowRightIcon />
              </Link>
            </article>

            <article className={styles.feature}>
              <div className={styles.featureIcon} aria-hidden="true">
                <ServerIcon />
              </div>
              <h3>MCP server</h3>
              <p>
                A local Model Context Protocol (MCP) server for Windows, Linux, and macOS that gives Claude Desktop, Cursor, and other AI assistants 13 tools to search your drone footage, score sharpness, inspect frames, export timeline markers, and render overlays—without uploading video.
              </p>
              <Link href="/mcp/" className="card-link">
                <span>Explore MCP server</span>
                <ArrowRightIcon />
              </Link>
            </article>
          </div>

          <h3 className="subsection-heading">Example AI workflows</h3>
          <div className="card-grid-2">
            <article className={styles.feature}>
              <h3>Identify top shots &amp; draft edits</h3>
              <p>
                Filter smooth-glide or orbit segments with <span className="inline-code">drone-path</span>, score keyframe and clip-wide sharpness to isolate the crispest takes, inspect extracted frames, and export DaVinci Resolve or Final Cut Pro timeline markers.
              </p>
            </article>

            <article className={styles.feature}>
              <h3>Open-data &amp; OpenStreetMap checks</h3>
              <p>
                Cross-reference objects and landmarks captured from multiple angles across flights to spot missing details or potential open-data improvements for OpenStreetMap and similar mapping projects.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="section section-alt" aria-labelledby="formats-heading">
        <div className="container">
          <div className="section-header">
            <p className="section-kicker">Open standards</p>
            <h2 id="formats-heading">Interoperable tracks, maps, and editor timelines</h2>
            <p>
              Export deterministic, byte-identical files from either the desktop app or the CLI for GIS tools, web viewers, and non-linear video editors.
            </p>
          </div>

          <ul className="format-list" aria-label="Supported output and export formats">
            <li>
              <span className="format-ext">.mp4</span>
              <span>H.264 or H.265 flight-path map overlay videos matched to source frame rate</span>
            </li>
            <li>
              <span className="format-ext">.gpx</span>
              <span>GPX 1.1 flight tracks for mapping and GIS software</span>
            </li>
            <li>
              <span className="format-ext">.geojson</span>
              <span>GeoJSON MultiLineString tracks for web maps and spatial scripts</span>
            </li>
            <li>
              <span className="format-ext">.kml / .kmz</span>
              <span>KML 2.2 and compressed KMZ tracks for Google Earth</span>
            </li>
            <li>
              <span className="format-ext">.json</span>
              <span>Per-frame telemetry documents covering position, attitude, and exposure</span>
            </li>
            <li>
              <span className="format-ext">.html</span>
              <span>Standalone offline Leaflet archive maps with optional launch-zone redaction</span>
            </li>
            <li>
              <span className="format-ext">.csv</span>
              <span>DaVinci Resolve timeline markers generated from detected shot segments</span>
            </li>
            <li>
              <span className="format-ext">.fcpxml</span>
              <span>Final Cut Pro 1.10 XML timeline markers and asset clips</span>
            </li>
          </ul>
        </div>
      </section>

      <FaqSection id="faq-heading" items={homeFaq} />
    </>
  );
}
