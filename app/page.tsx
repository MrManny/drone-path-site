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
import { SITE_NAME, SITE_URL, serializeJsonLd } from '../lib/metadata';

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
  softwareVersion: '2.6.0',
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
    'https://dronepath.dev/images/app-share-connect.jpg',
    'https://dronepath.dev/images/app-review-3d-trees.jpg',
    'https://dronepath.dev/images/app-review-split.jpg',
    'https://dronepath.dev/images/example-map-satellite.jpg',
    'https://dronepath.dev/images/example-map-topo-hud.jpg',
  ],
  featureList: [
    'Extract GPS telemetry from DJI videos: embedded CAM meta (DVTM) and .SRT subtitle files',
    'Frame-accurate satellite and topographic flight-path map overlay videos for DJI footage',
    'Convert DJI telemetry to GPX, KML, KMZ, GeoJSON, and per-frame JSON tracks',
    'Three-mode Desktop workspace (Atlas, Player, and Share & Connect) with persistent Folders popover, custom flight names, and offline drive support',
    'Landmark Shots camera-gaze finder in Atlas with per-pass camera view cones, Centered/Smoothest/Longest pass cards, and 250 m .SRT proximity fallback',
    'Unified Player with Side-by-Side, PiP, and 3D maps, J/K/L playback speed, Save Still Frame, zoomable timeline with dynamic filmstrip stills, and collapsible Shots & Markers and Map Studio inspectors',
    'Integrated Map Studio inside Player with reusable .dronepath.json presets, live styling, sidecar track exports, and single-clip or whole-flight batch rendering',
    'Share & Connect multi-flight exports (GPX, GeoJSON, KML, KMZ, standalone HTML web maps) with live 0–250 m launch-privacy redaction preview and one-click Connect AI Assistants MCP setup',
    '3D flight replay over satellite imagery and terrain with Overview and Follow cameras and optional OpenStreetMap buildings and trees',
    'FFmpeg blurdetect keyframe and clip-wide sharpness scoring cached in SQLite, plus DaVinci Resolve CSV and Final Cut Pro FCPXML timeline marker export',
    'Local Model Context Protocol (MCP) server with 14 tools so AI assistants like Claude, Cursor, and Codex can search and cull your drone footage',
  ],
  description:
    'Free, open-source tool that extracts GPS telemetry from DJI drone videos, renders synchronized flight-path map overlay videos, exports GPX/KML/GeoJSON tracks, organizes footage in a visual Desktop Archive, replays flights in 3D, scores shot sharpness, and connects AI agents over Model Context Protocol.',
};

const websiteJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: SITE_NAME,
  alternateName: 'drone-path',
  url: `${SITE_URL}/`,
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd(softwareJsonLd),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd(websiteJsonLd),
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
          <h2 id="outputs-heading">A flight map in sync with your footage</h2>
          <p>
            Draw your flight path over Esri satellite imagery or OpenTopoMap terrain, then export the map as a video you can use in your edit.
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
            <h2 id="desktop-archive-heading">Find your flights on a map</h2>
            <p>
              Add footage from local folders or external drives to a searchable flight library.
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
              alt="Atlas Landmark Shots rail showing ranked camera-gaze pass cards beside a satellite map with an orange coordinate pin and camera view cone"
              width={1600}
              height={950}
              loading="lazy"
            />
            <figcaption className={styles.featureCaption}>
              In <strong>Atlas</strong>, switch to <strong>Landmark Shots</strong> and click any spot on the map to browse ranked camera-gaze passes with per-pass view cones. Select a pass to open <strong>Player</strong> paused at the start of the shot.
            </figcaption>
          </figure>
        </div>

        <div className={`split-copy ${styles.archiveDetails}`}>
          <div>
            <h3>Three-mode desktop workspace</h3>
            <p>
              <strong>Atlas</strong> groups flights on a Canvas map with search, sort, availability pills, <strong>Sync with map</strong>, custom flight names, and offline drive support. Switch to <strong>Player</strong> for synchronized review and <strong>Map Studio</strong> rendering, or <strong>Share &amp; Connect</strong> for launch-redacted exports and AI assistant setup.
            </p>
          </div>
          <ul className="feature-list">
            <li><strong>Landmark Shots:</strong> Click any spot on the Atlas map to drop a pin, toggle <em>Camera view cones</em>, and sort continuous passes by Centered, Smoothest, or Longest—with 250 m proximity fallback for <code>.SRT</code> clips.</li>
            <li><strong>Filters &amp; Folders:</strong> Filter flights by duration, GPS availability, date range, tags, location, or current map bounds, and manage watched folders from the persistent <strong>Folders</strong> popover in any mode.</li>
            <li><strong>Share &amp; Connect:</strong> Export combined GPX, GeoJSON, KML, KMZ, or standalone HTML maps with a live 0–250 m launch-privacy preview, or copy one-click MCP setup snippets for AI assistants.</li>
          </ul>
        </div>
      </section>

      <section className={`section section-alt ${styles.whatsNew}`} aria-labelledby="whats-new-heading">
        <div className="container">
          <h2 id="whats-new-heading">What&apos;s new?</h2>
          <div className={styles.highlights}>
            <div className={styles.featured}>
              <div>
                <h3>Find landmark shots in Atlas <span className={styles.version}>v2.6.0</span></h3>
                <p>
                  The redesigned Desktop workspace opens in <strong>Atlas</strong> with a persistent <strong>Folders</strong> popover, custom flight names, and a <strong>Landmark Shots</strong> rail. Click any map point to drop a pin, toggle per-pass camera view cones, and browse keyframe pass cards sorted by Centered, Smoothest, or Longest—falling back to 250 m proximity matches for <code>.SRT</code> clips.
                </p>
              </div>
              <div>
                <h3>Review and render in the unified Player <span className={styles.version}>v2.6.0</span></h3>
                <p>
                  Open any shot in <strong>Player</strong> to scrub Side-by-Side, Picture-in-Picture, or 3D maps with J/K/L playback speed, <strong>Save Still Frame</strong>, and a zoomable timeline. Expand collapsible <strong>Shots</strong> (DaVinci Resolve CSV, Final Cut Pro FCPXML, telemetry JSON) and <strong>Map Studio</strong> inspectors for live styling, reusable <code>.dronepath.json</code> presets, and single-clip or whole-flight batch rendering.
                </p>
              </div>
              <div>
                <h3>Hide your launch location in Share &amp; Connect <span className={styles.version}>v2.6.0</span></h3>
                <p>
                  Switch to <strong>Share &amp; Connect</strong> to export all flights, the current Atlas filter, tagged clips, or selected flights to GPX, GeoJSON, KML, KMZ, or standalone HTML web maps with a live 0–250 m launch-privacy preview (50 m recommended) that automatically disables camera cones while redaction is active. In the same workspace, manage Allowed Folders and copy one-click JSON or Codex snippets for <strong>Connect AI Assistants</strong>.
                </p>
              </div>
            </div>
            <ul className={styles.secondary}>
              <li><strong>Localized offline manual</strong> <span className={styles.version}>v2.6.0</span> – Read the offline user manual in English, German, Spanish, French, or Japanese inside the Desktop app.</li>
              <li><strong>Custom flight names everywhere</strong> <span className={styles.version}>v2.6.0</span> – Name flights in Atlas and see them across search, Player breadcrumbs, Share &amp; Connect pickers, CLI, and MCP queries.</li>
              <li><strong>Zoomable timeline &amp; framing lane</strong> <span className={styles.version}>v2.4.2 · v2.5.0</span> – Zoom and pan the timeline with dynamic filmstrip stills, shot details, sharpness analysis, and a Distance from frame center lane.</li>
              <li><strong>3D buildings, forests &amp; camera view</strong> <span className={styles.version}>v2.0.0 · v2.3.0 · v2.4.0</span> – Replay flights in 3D over satellite imagery and terrain with OpenStreetMap buildings and trees, plus live camera view footprints on 2D maps.</li>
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
              Drone Path reads GPS position, altitude, drone and gimbal orientation, and camera settings from your recordings. It uses recorded telemetry timestamps and leaves gaps in the flight path where telemetry is missing. Tested with DJI Neo 2 footage.
            </p>
          </div>

          <div className="card-grid-2">
            <article className={styles.feature}>
              <h3>GPS data embedded in the MP4 (CAM meta / DVTM)</h3>
              <p>
                If the MP4 contains DJI&apos;s protobuf CAM meta stream (DVTM), Drone Path reads it directly. It extracts GPS coordinates, absolute altitude, 3-axis drone and gimbal orientation, drone yaw heading, and camera exposure settings per frame.
              </p>
            </article>

            <article className={styles.feature}>
              <h3>DJI .SRT subtitle telemetry</h3>
              <p>
                If the MP4 has no embedded telemetry, Drone Path reads the matching <span className="inline-code">.SRT</span> file next to the video. It calculates heading from the GPS track and splits the track wherever the signal drops out.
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
                OpenTopoMap
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="pillars-heading">
        <div className="container">
          <div className="section-header">
            <p className="section-kicker">Desktop app, CLI, and MCP</p>
            <h2 id="pillars-heading">Review, script, or connect to AI agents</h2>
            <p>
              All three use the same code to read telemetry, calculate positions, and render videos.
            </p>
          </div>

          <div className="card-grid-3">
            <article className={styles.feature}>
              <div className={styles.featureIcon} aria-hidden="true">
                <MonitorIcon />
              </div>
              <h3>Desktop app</h3>
              <p>
                The Electron app for Windows and Linux pairs three modes: <strong>Atlas</strong> for browsing flights and <strong>Landmark Shots</strong>, <strong>Player</strong> for synchronized Side-by-Side, PiP, or 3D review and <strong>Map Studio</strong> rendering, and <strong>Share &amp; Connect</strong> for launch-redacted exports and AI setup.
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
                Use the CLI in scripts on Windows, Linux, or macOS with Node.js 24 or newer. Render maps in batches, export DJI telemetry as GPX or KML, extract keyframes, and score sharpness over time. Index your clips in a searchable library.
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
                The local Model Context Protocol (MCP) server gives Claude Desktop, Cursor, and other AI assistants 14 tools on Windows, Linux, and macOS. They can search footage, score sharpness, inspect frames, export timeline markers, and render overlays while the raw video stays on your computer.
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
                Find smooth-glide or orbit segments with <span className="inline-code">drone-path</span>. Compare keyframe and clip-wide sharpness scores, inspect the extracted frames, then export markers for DaVinci Resolve or Final Cut Pro.
              </p>
            </article>

            <article className={styles.feature}>
              <h3>Open-data &amp; OpenStreetMap checks</h3>
              <p>
                Compare footage of the same object or landmark from different flights and angles to find details that could improve OpenStreetMap or other open mapping projects.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="section section-alt" aria-labelledby="formats-heading">
        <div className="container">
          <div className="section-header">
            <p className="section-kicker">Open standards</p>
            <h2 id="formats-heading">Export formats for maps and video editors</h2>
            <p>
              Export files for GIS tools, web maps, and video editors. The desktop app and CLI produce byte-identical files from the same inputs and settings.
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
