import type { Metadata } from 'next';
import Link from 'next/link';
import { HeroContourBackdrop } from '../../components/Icons';
import { FaqSection, type FaqItem } from '../../components/Faq';
import { createPageMetadata } from '../../lib/metadata';
import { TerminalDemo, type TerminalExample } from './TerminalDemo';
import styles from './page.module.css';

export const metadata: Metadata = createPageMetadata({
  title: 'Extract GPS from DJI Video – SRT to GPX, KML & GeoJSON CLI',
  description:
    'Free command-line tool that extracts GPS telemetry from DJI videos and .SRT files, converts it to GPX, KML, or GeoJSON, renders map overlays in batch, scores frame sharpness, and organizes footage by location.',
  path: '/cli/',
  ogDescription:
    'Convert DJI telemetry to GPX/KML/GeoJSON, batch-render flight-path map overlays, extract keyframes with sharpness scoring, search drone footage by location, and export editor markers.',
  image: {
    url: '/images/example-map-topo-hud.jpg',
    width: 768,
    height: 768,
    alt: 'Rendered topographic map video frame with heading, altitude, and speed HUD readout chips along the bottom',
  },
});

const quickStart: TerminalExample[] = [
  {
    command: 'npx drone-path "my-flight.mp4" --style topo --hud heading,alt,speed',
    processing: 'Reading DJI telemetry and rendering map frames…',
    result: 'Wrote out/my-flight_map.mp4',
  },
];

const renderExamples: TerminalExample[] = [
  {
    note: 'Satellite map with a growing trail',
    command: 'drone-path "flight.mp4"',
    processing: 'Rendering satellite map frames…',
    result: 'Wrote out/flight_map.mp4',
  },
  {
    note: 'Topographic map with HUD chips and a custom trail color',
    command: 'drone-path "flight.mp4" --style topo --hud heading,alt,speed --trail-color "#e63946cc"',
    processing: 'Rendering topographic map and HUD…',
    result: 'Wrote out/flight_map.mp4',
  },
  {
    note: 'Incremental batch render with NDJSON output',
    command: 'drone-path ./footage --recurse --skip-existing --json',
    processing: 'Scanning footage and rendering new clips…',
    result: 'Batch render complete',
  },
];

const keyframeExample: TerminalExample[] = [
  {
    command: 'drone-path extract-frame "flight.mp4" --at 2.5,f90 --max-width 640 --sharpness --json',
    processing: 'Seeking to 2.5 s and frame 90 and scoring luminance sharpness…',
    result: 'Extracted 2 JPEGs with telemetry snapshots and sharpness scores',
  },
];

const archiveExamples: TerminalExample[] = [
  {
    note: 'Index footage recursively, skipping unchanged files and *_map.mp4 outputs',
    command: 'drone-path archive scan /path/to/footage --recurse --json',
    processing: 'Reading telemetry from new and changed clips…',
    result: 'Archive index updated',
  },
  {
    note: 'Group clips into inferred flights',
    command: 'drone-path archive list --group-by flight',
    processing: 'Grouping clips by flight…',
    result: 'Found 3 flights',
  },
  {
    note: 'Tag a recording, then list clips that have every given tag',
    command: 'drone-path archive tag add "/footage/DJI_0001.MP4" Castle "Golden hour" && drone-path archive list --tag castle --tag "golden hour" --json',
    processing: 'Updating tags and filtering clips…',
    result: 'Found 1 matching clip',
  },
  {
    note: 'Find smooth-glide shots',
    command: 'drone-path archive list --segment-type smooth-glide --min-smoothness 0.8 --json',
    processing: 'Filtering shots by type and smoothness…',
    result: 'Found 5 matching shots',
  },
  {
    note: 'Analyze and query clip-wide sharpness timelines (1 sample/sec cached in SQLite)',
    command: 'drone-path archive analyze-sharpness "flight.mp4" --json && drone-path archive sharpness "flight.mp4" --start-sec 5 --end-sec 20 --json',
    processing: 'Computing luminance blurdetect timeline and querying cached range…',
    result: 'Returned 16 sharpness samples',
  },
  {
    note: 'Find clips that passed near or looked toward a coordinate',
    command: 'drone-path archive near 46.62,14.31 --radius 250 --include-gaze --json',
    processing: 'Checking flight tracks and camera footprints…',
    result: 'Found 4 matching clips',
  },
  {
    note: 'Export editor markers',
    command: 'drone-path archive export-markers shots.csv --segment-type smooth-glide',
    processing: 'Collecting smooth-glide segments…',
    result: 'Wrote shots.csv',
  },
  {
    note: 'Export a standalone map with camera gaze and launch redaction',
    command: 'drone-path archive export-map flights.html --include-gaze --redact-launch 150',
    processing: 'Building map and redacting launch zones…',
    result: 'Wrote flights.html',
  },
  {
    note: 'Export combined tracks with launch redaction',
    command: 'drone-path archive export-tracks flights.gpx --redact-launch 150',
    processing: 'Combining tracks and redacting launch zones…',
    result: 'Wrote flights.gpx',
  },
];

const cliFaq: FaqItem[] = [
  {
    question: 'How do I convert DJI .SRT telemetry to GPX or KML?',
    answer:
      'Run drone-path "flight.mp4" --track-out flight.gpx with the .SRT file next to the video. The output format follows the file extension: .gpx, .kml, .kmz, .geojson, or .json. If the MP4 already embeds DJI CAM meta (DVTM) telemetry, no .SRT file is needed.',
  },
  {
    question: 'Can I process a whole folder of drone videos?',
    answer:
      'Yes. Pass a folder with --recurse to render every clip, and add --skip-existing to only process new recordings. Add --json for machine-readable NDJSON output in scripts.',
  },
  {
    question: 'How do I find drone footage of a specific place?',
    answer:
      'Index your footage once with drone-path archive scan, then run drone-path archive near <lat>,<lon> --radius 250 --include-gaze to list every clip that flew near the spot or pointed its camera at it. The index also remembers clips on disconnected external drives.',
  },
  {
    question: 'What do I need to run the CLI?',
    answer:
      'Node.js 24 or newer on Windows, Linux, or macOS. FFmpeg and FFprobe are bundled, so npx drone-path works without extra setup. The CLI is free and open source under the MIT license.',
  },
];

export default function CliPage() {
  return (
    <>
      <section className="hero" aria-labelledby="cli-heading">
        <HeroContourBackdrop />
        <div className="container hero-grid-single">
          <h1 id="cli-heading">
            Extract GPS from DJI videos, render map overlays, and search your footage.
          </h1>
          <p className="hero-lead">
            The free, open-source <span className="inline-code">drone-path</span> CLI converts DJI telemetry (embedded in the MP4 or from .SRT files) to GPX, KML, and GeoJSON, batch-renders flight-path map overlay videos, extracts keyframes, and builds a local footage library that finds clips by location in milliseconds.
          </p>
          <div className="cta-row">
            <a
              href="https://github.com/MrManny/drone-path/blob/main/docs/user/cli.md"
              className="btn btn-primary"
              target="_blank"
              rel="noopener noreferrer"
            >
              Full CLI manual on GitHub
            </a>
            <Link href="/mcp/" className="btn btn-secondary">
              Expose tools via MCP
            </Link>
          </div>
          <TerminalDemo label="Run CLI with npx" examples={quickStart} />
        </div>
      </section>

      <section className="section section-alt" aria-labelledby="render-heading">
        <div className="container">
          <div className="section-header">
            <p className="section-kicker">Map video rendering</p>
            <h2 id="render-heading">Render flight-path overlays in batch or single runs</h2>
            <p>
              Pass individual <span className="inline-code">.mp4</span> files or folders (with <span className="inline-code">--recurse</span>). Options can also live in a <span className="inline-code">.dronepath.json</span> config file discovered upward from the working directory.
            </p>
          </div>

          <div className={styles.demoSpacing}>
            <TerminalDemo label="CLI render examples" examples={renderExamples} />
          </div>

          <div className={`card-grid-2 ${styles.demoSpacing}`}>
            <figure className="media-figure">
              <div className="media-frame">
                <img
                  src="/images/example-source-frame.jpg"
                  alt="Source DJI video frame looking over autumn forest toward mountain peaks"
                  width={1280}
                  height={720}
                  loading="lazy"
                />
              </div>
              <figcaption className="media-caption">Source footage</figcaption>
            </figure>
            <figure className="media-figure">
              <div className="media-frame">
                <img
                  src="/images/example-map-topo-hud.jpg"
                  alt="Rendered topographic map video frame with heading, altitude, and speed HUD readout chips along the bottom"
                  width={768}
                  height={768}
                  loading="lazy"
                />
              </div>
              <figcaption className="media-caption">
                Rendered overlay: <span className="inline-code">--style topo --hud heading,alt,speed</span>
              </figcaption>
            </figure>
          </div>

          <details className="table-disclosure">
            <summary>Common CLI render options</summary>
            <div className="table-scroll" role="region" aria-label="Common CLI render options" tabIndex={0}>
              <table className="spec-table">
                <caption>Selected CLI flags and defaults (run npx drone-path --help for all options)</caption>
                <thead>
                  <tr>
                    <th scope="col">CLI flag</th>
                    <th scope="col">Default</th>
                    <th scope="col">Description</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <th scope="row"><code>--out-dir</code>, <code>--out-suffix</code></th>
                    <td><code>out</code>, <code>_map</code></td>
                    <td>Output directory and filename suffix (<span className="inline-code">&lt;basename&gt;_map.mp4</span>)</td>
                  </tr>
                  <tr>
                    <th scope="row"><code>--width</code>, <code>--height</code></th>
                    <td><code>768</code> × <code>768</code></td>
                    <td>Output canvas dimensions in pixels (rounded down to even)</td>
                  </tr>
                  <tr>
                    <th scope="row"><code>--style</code>, <code>--trail-color</code></th>
                    <td><code>satellite</code></td>
                    <td>Map tiles (<span className="inline-code">satellite</span> or <span className="inline-code">topo</span>) and RGB/RGBA hex trail color</td>
                  </tr>
                  <tr>
                    <th scope="row"><code>--view</code>, <code>--zoom</code>, <code>--zoom-out</code></th>
                    <td><code>follow</code>, <code>0</code>, <code>1</code></td>
                    <td>Camera mode (<span className="inline-code">follow</span> or <span className="inline-code">overview</span>), fixed zoom (<span className="inline-code">0</span> = auto-fit), and pull-back</td>
                  </tr>
                  <tr>
                    <th scope="row"><code>--hud</code></th>
                    <td><code>heading</code></td>
                    <td>Comma-separated HUD chips (<span className="inline-code">heading,alt,speed</span>) or <span className="inline-code">none</span></td>
                  </tr>
                  <tr>
                    <th scope="row"><code>--codec</code>, <code>--quality</code>, <code>--preset</code></th>
                    <td><code>h264</code>, <code>high</code>, <code>medium</code></td>
                    <td>Encoder (<span className="inline-code">h264</span>/<span className="inline-code">h265</span>), quality (<span className="inline-code">near-lossless</span> to <span className="inline-code">low</span>), and speed</td>
                  </tr>
                  <tr>
                    <th scope="row"><code>--track-out &lt;file&gt;</code></th>
                    <td>—</td>
                    <td>Write a flight track alongside the render (<span className="inline-code">.gpx</span>, <span className="inline-code">.geojson</span>, <span className="inline-code">.kml</span>, <span className="inline-code">.kmz</span>, or <span className="inline-code">.json</span>)</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </details>
        </div>
      </section>

      <section className="section" aria-labelledby="tracks-heading">
        <div className="container">
          <div className="section-header">
            <p className="section-kicker">Tracks &amp; keyframes</p>
            <h2 id="tracks-heading">Convert DJI telemetry to GPX, KML, and GeoJSON tracks</h2>
            <p>
              Track vertices sit only at decoded GPS fixes—telemetry gaps break lines into separate segments, altitude uses absolute GPS meters above mean sea level, and timestamps are never invented.
            </p>
          </div>

          <div className="card-grid-2">
            <div className="table-scroll" role="region" aria-label="Track export formats" tabIndex={0}>
              <table className="spec-table">
                <caption>Formats selected by --track-out extension</caption>
                <thead>
                  <tr>
                    <th scope="col">Extension</th>
                    <th scope="col">Format</th>
                    <th scope="col">Best used in</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <th scope="row"><code>.gpx</code></th>
                    <td>GPX 1.1 track</td>
                    <td>Google Earth, QGIS, mapping tools</td>
                  </tr>
                  <tr>
                    <th scope="row"><code>.geojson</code></th>
                    <td>GeoJSON MultiLineString</td>
                    <td>QGIS, web maps, spatial scripts</td>
                  </tr>
                  <tr>
                    <th scope="row"><code>.kml</code> / <code>.kmz</code></th>
                    <td>KML 2.2 / zipped KML</td>
                    <td>Google Earth</td>
                  </tr>
                  <tr>
                    <th scope="row"><code>.json</code></th>
                    <td>Per-frame telemetry document</td>
                    <td>Downstream analysis (<span className="inline-code">telemetry-json.schema.json</span>)</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div className="card">
              <h3>Extract targeted keyframes &amp; score sharpness</h3>
              <p>
                Pull JPEG frames at exact seconds (<span className="inline-code">2.5</span>) or 0-based frame numbers (<span className="inline-code">f90</span>) using fast input seeking without decoding preceding GOPs. With <span className="inline-code">--json</span>, each entry returns dimensions and the nearest telemetry snapshot (<span className="inline-code">lat</span>, <span className="inline-code">lon</span>, <span className="inline-code">altRelM</span>, <span className="inline-code">altAbsM</span>, <span className="inline-code">speedMps</span>, <span className="inline-code">headingDeg</span>, gimbal angles, ISO, and shutter); add <span className="inline-code">--sharpness</span> to score decoded luminance before JPEG compression.
              </p>
              <TerminalDemo label="Extract keyframes example" examples={keyframeExample} />
            </div>
          </div>
        </div>
      </section>

      <section className="section section-alt" aria-labelledby="archive-heading">
        <div className="container">
          <div className="section-header">
            <p className="section-kicker">Footage library</p>
            <h2 id="archive-heading">Organize and search your drone footage by location</h2>
            <p>
              <span className="inline-code">drone-path archive</span> indexes clips incrementally into a local spatial archive (Node 24&apos;s built-in <span className="inline-code">node:sqlite</span>, zero native addons) and remembers footage even when external drives are disconnected (<span className="inline-code">offline</span> vs. <span className="inline-code">online</span>). Tag recordings with <span className="inline-code">archive tag add</span> and <span className="inline-code">archive tag remove</span>, then filter <span className="inline-code">archive list</span> or <span className="inline-code">archive near</span> with <span className="inline-code">--tag</span>.
            </p>
          </div>

          <div className={styles.demoSpacing}>
            <TerminalDemo label="Spatial archive command examples" examples={archiveExamples} />
          </div>

          <div className={`card-grid-3 ${styles.archiveFeatures}`}>
            <article>
              <h3>Kinematic shots &amp; sharpness</h3>
              <p>
                Classifies segments into <span className="inline-code">takeoff</span>, <span className="inline-code">landing</span>, <span className="inline-code">hover</span>, <span className="inline-code">smooth-glide</span>, <span className="inline-code">orbit</span>, <span className="inline-code">gimbal-reveal</span>, and <span className="inline-code">reposition</span> with smoothness scores from 0 to 1, and pairs with opt-in <span className="inline-code">archive analyze-sharpness</span> / <span className="inline-code">archive sharpness</span> timelines cached in SQLite for offline culling and NDJSON export.
              </p>
            </article>

            <article>
              <h3>Search by where the camera pointed</h3>
              <p>
                Projects an approximate 75°×50° ground footprint from the gimbal angles embedded in DJI videos (DVTM) so <span className="inline-code">archive near --include-gaze</span> finds clips that looked at a landmark even when the drone flew past it.
              </p>
            </article>

            <article>
              <h3>NLE markers &amp; privacy redaction</h3>
              <p>
                Export shot segments as DaVinci Resolve CSV (<span className="inline-code">.csv</span>) or Final Cut Pro XML 1.10 (<span className="inline-code">.fcpxml</span>) markers, or strip launch/landing geometry from shared maps with <span className="inline-code">--redact-launch &lt;m&gt;</span>.
              </p>
            </article>
          </div>
        </div>
      </section>

      <FaqSection id="cli-faq-heading" items={cliFaq} />
    </>
  );
}
