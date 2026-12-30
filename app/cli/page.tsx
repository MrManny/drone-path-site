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
import { TerminalDemo, type TerminalExample } from './TerminalDemo';
import styles from './page.module.css';

export const metadata: Metadata = createPageMetadata({
  absoluteTitle: 'DJI SRT & MP4 to GPX/KML Extractor CLI | Drone Path',
  description:
    'Extract GPS telemetry from DJI MP4 and .SRT files to GPX, KML, or GeoJSON, batch-render flight-path animations, and extract sharp keyframes locally.',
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
    note: 'Extract keyframes with telemetry and sharpness scores',
    command: 'drone-path extract-frame "flight.mp4" --at 2.5,f90 --max-width 640 --sharpness --json',
    processing: 'Seeking to 2.5 s and frame 90 and scoring luminance sharpness…',
    result: 'Extracted 2 JPEGs with telemetry snapshots and sharpness scores',
  },
  {
    note: 'Sample evenly spaced frames across a time range',
    command: 'drone-path extract-frame "flight.mp4" --range 10-20@2 --max-width 640 --json',
    processing: 'Extracting frames from 10 s to 20 s every 2 s…',
    result: 'Extracted 6 JPEGs with telemetry snapshots',
  },
  {
    note: 'Generate a tiled JPEG contact sheet with burned-in timestamps and per-tile telemetry',
    command: 'drone-path contact-sheet "flight.mp4" --cols 4 --rows 3 --tile-width 480 --telemetry --json',
    processing: 'Sampling 12 evenly spaced tiles in one FFmpeg pass…',
    result: 'Wrote flight_sheet.jpg (1920x810, 4x3) with per-tile telemetry',
  },
];

const archiveExamples: TerminalExample[] = [
  {
    note: 'Index footage recursively (lean --json output by default for agentic sessions)',
    command: 'drone-path archive scan /path/to/footage --recurse --json',
    processing: 'Reading telemetry from new and changed clips…',
    result: 'Archive index updated',
  },
  {
    note: 'Pick extra JSON fields with --fields (or --fields all for full records)',
    command: 'drone-path archive list --fields path,tags,video.fps --json',
    processing: 'Reading selected fields from the archive…',
    result: 'Returned lean JSON clip list',
  },
  {
    note: 'Export photo positions, altitude, and gimbal data as GPX, GeoJSON, KML, or KMZ',
    command: 'drone-path archive export-tracks photos.gpx --media-type photo',
    processing: 'Reading geotagged photos from the archive…',
    result: 'Wrote photos.gpx',
  },
  {
    note: 'Group clips into inferred flights (includes custom flight names set in Desktop)',
    command: 'drone-path archive list --group-by flight',
    processing: 'Grouping clips by flight…',
    result: 'Found 3 flights',
  },
  {
    note: 'Find smooth-glide shots',
    command: 'drone-path archive list --segment-type smooth-glide --min-smoothness 0.8 --json',
    processing: 'Filtering shots by type and smoothness…',
    result: 'Found 5 matching shots',
  },
  {
    note: 'Save one sharpness sample per second in SQLite and query a time range',
    command: 'drone-path archive analyze-sharpness "flight.mp4" --json && drone-path archive sharpness "flight.mp4" --start-sec 5 --end-sec 20 --json',
    processing: 'Scoring frame sharpness with blurdetect and reading the requested range…',
    result: 'Returned 16 sharpness samples',
  },
  {
    note: 'Tag a recording and find clips by tag',
    command: 'drone-path archive tag add "flight.mp4" "Golden hour" && drone-path archive list --tag "golden hour" --json',
    processing: 'Updating tags and filtering clips…',
    result: 'Found 1 matching clip',
  },
  {
    note: 'Find clips that passed near or looked toward a coordinate',
    command: 'drone-path archive near 46.62,14.31 --radius 250 --include-gaze --json',
    processing: 'Checking flight tracks and camera footprints…',
    result: 'Found 4 matching clips',
  },
  {
    note: 'Find continuous camera-view shots of a landmark, sorted closest to frame center',
    command: 'drone-path archive shots-at 46.7554,14.4532 --min-duration 4 --min-smoothness 0.8 --sort closest-to-center --json',
    processing: 'Finding continuous camera passes covering the coordinate…',
    result: 'Found 3 matching shots',
  },
  {
    note: 'Export editor markers',
    command: 'drone-path archive export-markers shots.csv --segment-type smooth-glide',
    processing: 'Collecting smooth-glide segments…',
    result: 'Wrote shots.csv',
  },
  {
    note: 'Export a standalone interactive HTML map with camera gaze footprints',
    command: 'drone-path archive export-map flights.html --include-gaze',
    processing: 'Building standalone flight map…',
    result: 'Wrote flights.html',
  },
  {
    note: 'Export combined flight tracks (GPX, GeoJSON, KML, or KMZ)',
    command: 'drone-path archive export-tracks flights.gpx',
    processing: 'Combining full flight tracks…',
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
      'Index your footage once with drone-path archive scan, then run drone-path archive near <lat>,<lon> --radius 250 --include-gaze to list matching clips, or drone-path archive shots-at <lat>,<lon> to find and rank every continuous camera-view pass covering the landmark. The index also remembers clips on disconnected external drives.',
  },
  {
    question: 'What do I need to run the CLI?',
    answer:
      'Node.js 24 or newer on Windows, Linux, or macOS. FFmpeg and FFprobe are bundled, so npx drone-path works without extra setup. The CLI is free and open source under the MIT license.',
  },
];

const cliBreadcrumbJsonLd = createBreadcrumbJsonLd([
  { name: 'Home', path: '/' },
  { name: 'CLI & spatial archive', path: '/cli/' },
]);

export default function CliPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd(cliBreadcrumbJsonLd),
        }}
      />
      <section className="hero" aria-labelledby="cli-heading">
        <HeroContourBackdrop />
        <div className="container hero-grid-single">
          <h1 id="cli-heading">
            Extract GPS from DJI videos, render map overlays, and search your footage.
          </h1>
          <p className="hero-lead">
            Use the free, open-source <span className="inline-code">drone-path</span> CLI to turn DJI telemetry from MP4 or .SRT files into GPX, KML, or GeoJSON tracks. Render map overlays in batches, extract keyframes, and index your footage locally so you can find clips by location in milliseconds.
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
            <a
              href="https://github.com/MrManny/drone-path/blob/main/skills/drone-path/SKILL.md"
              className="btn btn-secondary"
              target="_blank"
              rel="noopener noreferrer"
            >
              Agent skill (SKILL.md)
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
            <h2 id="render-heading">Render a map overlay for one clip or a folder</h2>
            <p>
              Pass individual <span className="inline-code">.mp4</span> files or use <span className="inline-code">--recurse</span> with a folder. You can also save options in <span className="inline-code">.dronepath.json</span>. The CLI looks for it in the working directory and its parent directories.
            </p>
          </div>

          <div className={styles.demoSpacing}>
            <TerminalDemo label="CLI render examples" examples={renderExamples} />
          </div>

          <div className={`card-grid-2 ${styles.demoSpacing}`}>
            <figure className="media-figure">
              <ExpandableScreenshot
                src="/images/example-source-frame.jpg"
                alt="Source DJI video frame looking over autumn forest toward mountain peaks"
                width={1280}
                height={720}
                loading="lazy"
              />
              <figcaption className="media-caption">Source footage</figcaption>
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
                    <th scope="row"><code>--heading-format</code></th>
                    <td><code>arrow</code></td>
                    <td>Heading readout as a directional <span className="inline-code">arrow</span> or numeric <span className="inline-code">degrees</span> (new in v2.4.0)</td>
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
              Each track point comes from a decoded GPS fix. Gaps in telemetry split the track into separate segments. The export uses GPS altitude in meters above mean sea level and keeps the recorded timestamps.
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
              <h3>Extract keyframes, contact sheets &amp; sharpness</h3>
              <p>
                Extract JPEGs at exact times (<span className="inline-code">--at 2.5,f90</span>) or uniform intervals (<span className="inline-code">--range 10-20@2</span>) with <span className="inline-code">extract-frame</span>—seeking directly without decoding earlier GOPs and optionally scoring luminance sharpness (<span className="inline-code">--sharpness</span>). Or run <span className="inline-code">contact-sheet</span> to tile evenly spaced frames across a clip or time range (<span className="inline-code">--from</span>/<span className="inline-code">--to</span>, <span className="inline-code">--cols</span>/<span className="inline-code">--rows</span>, <span className="inline-code">--tile-width</span>) with optional timestamps and per-tile telemetry (<span className="inline-code">--telemetry --json</span>).
              </p>
              <TerminalDemo label="Extract keyframes and contact sheet examples" examples={keyframeExample} />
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
              <span className="inline-code">drone-path archive</span> indexes MP4 videos and DJI photos (JPEG and DNG) in a local SQLite database. Search by location even when the drive is offline. Use <span className="inline-code">--media-type photo</span> to find photos or export their positions, altitude, and gimbal data to GPX, GeoJSON, KML, or KMZ; photos taken without a GPS lock are indexed cleanly as <span className="inline-code">no-gps</span>.
            </p>
          </div>

          <div className={styles.demoSpacing}>
            <TerminalDemo label="Spatial archive command examples" examples={archiveExamples} />
          </div>

          <div className={`card-grid-3 ${styles.archiveFeatures}`}>
            <article>
              <h3>Kinematic shots &amp; sharpness</h3>
              <p>
                The archive scores shot smoothness from 0 to 1 and labels each segment <span className="inline-code">takeoff</span>, <span className="inline-code">landing</span>, <span className="inline-code">hover</span>, <span className="inline-code">smooth-glide</span>, <span className="inline-code">orbit</span>, <span className="inline-code">gimbal-reveal</span>, or <span className="inline-code">reposition</span>. To compare sharpness, run <span className="inline-code">archive analyze-sharpness</span> to save a timeline in SQLite. Use <span className="inline-code">archive sharpness</span> to query it offline or export it as NDJSON.
              </p>
            </article>

            <article>
              <h3>Search by where the camera pointed</h3>
              <p>
                <span className="inline-code">archive near --include-gaze</span> and <span className="inline-code">archive shots-at</span> use gimbal angles from DJI&apos;s embedded DVTM telemetry to project an approximate 75°×50° camera footprint onto the ground. Find matching clips or rank every continuous camera pass covering a landmark by duration, smoothness, or closest-to-center framing.
              </p>
            </article>

            <article>
              <h3>Lean JSON for agents &amp; NLE markers</h3>
              <p>
                <span className="inline-code">archive scan</span>, <span className="inline-code">list</span>, <span className="inline-code">near</span>, and <span className="inline-code">shots-at</span> emit lean <span className="inline-code">--json</span> records by default to save context in agentic sessions; pass <span className="inline-code">--fields &lt;list&gt;</span> or <span className="inline-code">--fields all</span> when you need extra properties. Export shot segments as DaVinci Resolve CSV (<span className="inline-code">.csv</span>) or Final Cut Pro XML 1.10 (<span className="inline-code">.fcpxml</span>) markers.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="cli-skill-heading">
        <div className="container">
          <div className="section-header">
            <p className="section-kicker">AI agent skill</p>
            <h2 id="cli-skill-heading">Use the Drone Path skill with coding agents</h2>
            <p>
              Drop <span className="inline-code">SKILL.md</span> into your agent&apos;s skills folder so it picks the right archive, <span className="inline-code">extract-frame</span>, and render commands and parses <span className="inline-code">--json</span> output accurately. It works out of the box with no separate Drone Path install—commands run on demand with <span className="inline-code">npx drone-path@latest</span> (Node.js 24+, FFmpeg bundled) and prefer connected MCP tools when configured.
            </p>
          </div>
          <div className="cta-row">
            <a
              href="https://github.com/MrManny/drone-path/blob/main/skills/drone-path/SKILL.md"
              className="btn btn-primary"
              target="_blank"
              rel="noopener noreferrer"
            >
              View SKILL.md on GitHub
            </a>
          </div>
        </div>
      </section>

      <FaqSection id="cli-faq-heading" items={cliFaq} alt />
    </>
  );
}
