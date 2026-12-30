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
  absoluteTitle: 'Local DJI MCP Server for Claude & Cursor | Drone Path',
  description:
    'Free local DJI MCP server for Claude, Cursor & Codex: search MP4/.SRT footage by location, score shots, and render map overlays locally. No upload.',
  path: '/mcp/',
  ogDescription:
    'Give Claude Desktop, Cursor, or another MCP client 15 tools for working with DJI recordings. Use --allow-root to limit where the tools read and write. Raw video stays on your computer.',
});

const mcpFaq: FaqItem[] = [
  {
    question: 'What is the Drone Path MCP server?',
    answer:
      'A free, open-source Model Context Protocol server started with npx drone-path mcp. It gives AI assistants such as Claude Desktop and Cursor 15 tools to index, search, score sharpness, and inspect your DJI drone footage and to render flight-path map overlays.',
  },
  {
    question: 'Does my drone footage get uploaded to the AI provider?',
    answer:
      'No. The server runs locally over stdio, so raw video stays on your disk. The assistant only receives the structured results it asks for, such as clip lists, telemetry summaries, or small JPEG keyframes.',
  },
  {
    question: 'Can the AI fly or control my drone?',
    answer:
      'No. Drone Path works only with recorded footage. It reads telemetry from existing videos and photos and has no connection to the drone or controller.',
  },
  {
    question: 'How do I add it to Claude Desktop or Cursor?',
    answer:
      'Add a drone-path entry to the mcpServers section of your client configuration with the command npx and the arguments -y drone-path mcp --allow-root followed by your footage folder—or open Share & Connect → Connect AI Assistants in the Desktop app to manage Allowed Folders and copy one-click JSON Config or Codex setup snippets backed by the bundled offline MCP launcher.',
  },
];

const mcpBreadcrumbJsonLd = createBreadcrumbJsonLd([
  { name: 'Home', path: '/' },
  { name: 'MCP server', path: '/mcp/' },
]);

export default function McpPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd(mcpBreadcrumbJsonLd),
        }}
      />
      <section className="hero" aria-labelledby="mcp-heading">
        <HeroContourBackdrop />
        <div className="container hero-grid-single">
          <h1 id="mcp-heading">
            DJI MCP server: let AI assistants search your local drone footage.
          </h1>
          <p className="hero-lead">
            <span className="inline-code">drone-path mcp</span> starts a free, local Model Context Protocol (MCP) server for Claude Desktop, Cursor, and other AI assistants. Agents search your DJI footage by location and shot type, score keyframe and clip-wide sharpness, inspect frames and telemetry, export video editor markers, and render flight-path map videos while raw 4K footage stays on your disk.
          </p>
          <div className="cta-row">
            <a
              href="https://github.com/MrManny/drone-path/blob/main/docs/user/cli.md#mcp-server"
              className="btn btn-primary"
              target="_blank"
              rel="noopener noreferrer"
            >
              MCP docs on GitHub
            </a>
            <a
              href="https://github.com/MrManny/drone-path/blob/main/skills/drone-path/SKILL.md"
              className="btn btn-secondary"
              target="_blank"
              rel="noopener noreferrer"
            >
              Agent skill (SKILL.md)
            </a>
            <Link href="/cli/" className="btn btn-secondary">
              Explore CLI &amp; archive
            </Link>
          </div>
          <div className="hero-command" role="region" aria-label="Start MCP server command">
            <span className="hero-command-prompt" aria-hidden="true">$</span>
            <code>npx drone-path mcp --allow-root /path/to/footage</code>
          </div>
        </div>
      </section>

      <section className="section section-alt" aria-labelledby="workflows-heading">
        <div className="container">
          <div className="section-header">
            <p className="section-kicker">Agent workflows</p>
            <h2 id="workflows-heading">What you can ask an AI assistant to do</h2>
            <p>
              Ask Claude Desktop, Cursor, or another MCP client to find footage of a landmark, rank takes by smoothness or sharpness, or export timeline markers and map overlays. Your raw 4K footage stays on your disk.
            </p>
          </div>

          <div className="card-grid-3">
            <article className="card">
              <h3>Find footage of a location</h3>
              <p>
                &ldquo;Scan my trip folder, find every recording whose camera gaze passed over 46.62, 14.31 within 250 m, and summarize the flights.&rdquo;
              </p>
            </article>

            <article className="card">
              <h3>Shortlist smooth, sharp shots</h3>
              <p>
                &ldquo;List smooth-glide shots with smoothness above 0.85, analyze clip-wide sharpness to find the sharpest windows, extract preview keyframes with sharpness scores, and export DaVinci Resolve timeline markers.&rdquo;
              </p>
            </article>

            <article className="card">
              <h3>Render a map for one clip</h3>
              <p>
                &ldquo;Render a topographic map overlay with speed and altitude HUD for the selected clip and save a GPX track beside it.&rdquo;
              </p>
            </article>
          </div>

          <figure className="media-figure section-media">
            <ExpandableScreenshot
              src="/images/app-archive-workspace.jpg"
              alt="Atlas listing three DJI photos and two videos beside a satellite map with photo thumbnails"
              width={1600}
              height={950}
              loading="lazy"
            />
            <figcaption className="media-caption">
              Agents query the same local spatial archive that the Desktop app shows on its multi-flight map.
            </figcaption>
          </figure>
        </div>
      </section>

      <section className="section" aria-labelledby="tools-heading">
        <div className="container">
          <div className="section-header">
            <p className="section-kicker">Tool catalog</p>
            <h2 id="tools-heading">The 15 MCP tools</h2>
            <p>
              Filter archive searches with <code>mediaType</code> (<code>photo</code>, <code>video</code>, or <code>all</code>). For photos, omit segment and smoothness filters. Pass a JPEG or DNG path in <code>videoPath</code> to inspect its metadata with <code>clip_get_telemetry</code>.
            </p>
          </div>

          <div className="table-scroll" role="region" aria-label="MCP tool catalog" tabIndex={0}>
            <table className="spec-table">
              <caption>Tools available in drone-path mcp</caption>
              <thead>
                <tr>
                  <th scope="col">Tool</th>
                  <th scope="col">Purpose</th>
                  <th scope="col">Key arguments</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row"><code>archive_scan</code></th>
                  <td>Index MP4 videos and DJI photos (JPEG/DNG) in SQLite</td>
                  <td><code>dirs</code>, <code>recurse?</code>, <code>prune?</code>, <code>limit?</code>, <code>offset?</code></td>
                </tr>
                <tr>
                  <th scope="row"><code>archive_list_clips</code></th>
                  <td>List matching indexed videos and photos without tracks, 100 per page by default</td>
                  <td><code>bbox?</code>, <code>after?</code>/<code>afterMs?</code>, <code>before?</code>/<code>beforeMs?</code>, <code>minDistanceM?</code>, <code>availability?</code>, <code>mediaType?</code>, <code>segmentType?</code>, <code>minSmoothness?</code>, <code>tags?</code>, <code>limit?</code>, <code>offset?</code></td>
                </tr>
                <tr>
                  <th scope="row"><code>archive_list_flights</code></th>
                  <td>List matching videos and photos grouped into inferred flights (including custom flight names)</td>
                  <td>Same filter fields as <code>archive_list_clips</code></td>
                </tr>
                <tr>
                  <th scope="row"><code>archive_find_at_point</code></th>
                  <td>Find videos or photos taken near or looking at a coordinate</td>
                  <td><code>lat</code>, <code>lon</code>, <code>radiusM?</code>, <code>includeGaze?</code>, <code>mediaType?</code></td>
                </tr>
                <tr>
                  <th scope="row"><code>archive_find_shots_at_point</code></th>
                  <td>Find video passes or photos showing a coordinate</td>
                  <td><code>lat</code>, <code>lon</code>, <code>minDurationSec?</code>, <code>segmentType?</code>, <code>minSmoothness?</code>, <code>sortBy?</code> (<code>duration</code> | <code>smoothness</code> | <code>closest-to-center</code>), <code>availability?</code>, <code>mediaType?</code>, <code>tags?</code>, <code>limit?</code>, <code>offset?</code></td>
                </tr>
                <tr>
                  <th scope="row"><code>archive_list_segments</code></th>
                  <td>List video segments by smoothness (rejects photo-only searches)</td>
                  <td>Same filter fields as <code>archive_list_clips</code></td>
                </tr>
                <tr>
                  <th scope="row"><code>archive_tag_clip</code></th>
                  <td>Add tags to an indexed recording and return its current tags</td>
                  <td><code>clipPath</code>, <code>tags</code></td>
                </tr>
                <tr>
                  <th scope="row"><code>archive_untag_clip</code></th>
                  <td>Remove tags from an indexed recording and return its current tags</td>
                  <td><code>clipPath</code>, <code>tags</code></td>
                </tr>
                <tr>
                  <th scope="row"><code>archive_analyze_sharpness</code></th>
                  <td>Opt in to clip-wide sharpness analysis and cache the timeline in SQLite</td>
                  <td><code>videoPath</code>, <code>mode?</code> (<code>sampled</code> | <code>every-frame</code>), <code>analysisWidth?</code>, <code>minEdgeCoverage?</code>, <code>force?</code></td>
                </tr>
                <tr>
                  <th scope="row"><code>archive_get_sharpness</code></th>
                  <td>Query stored sharpness timelines offline (bounded) or export full NDJSON</td>
                  <td><code>videoPath</code>, <code>mode?</code>, <code>startSec?</code>, <code>endSec?</code>, <code>limit?</code> (1–2000), <code>offset?</code>, <code>outPath?</code></td>
                </tr>
                <tr>
                  <th scope="row"><code>clip_get_telemetry</code></th>
                  <td>Read video or photo telemetry, including shot segments for videos</td>
                  <td><code>videoPath</code>, <code>includeSamples?</code>, <code>maxSamples?</code> (1–2000)</td>
                </tr>
                <tr>
                  <th scope="row"><code>clip_extract_keyframes</code></th>
                  <td>Extract JPEG keyframes by timestamp/frame or interval range, with telemetry snapshots and optional sharpness scores</td>
                  <td><code>videoPath</code>, <code>at?</code> (string or array) or <code>range?</code>, <code>maxWidth?</code>, <code>outDir?</code>, <code>sharpness?</code></td>
                </tr>
                <tr>
                  <th scope="row"><code>clip_extract_contact_sheet</code></th>
                  <td>Generate a tiled JPEG contact sheet with optional timestamp labels, per-tile metadata, and optional telemetry</td>
                  <td><code>videoPath</code>, <code>fromSec?</code>, <code>toSec?</code>, <code>cols?</code>, <code>rows?</code>, <code>tileWidth?</code>, <code>timestamps?</code>, <code>includeTelemetry?</code>, <code>outPath?</code></td>
                </tr>
                <tr>
                  <th scope="row"><code>export_markers</code></th>
                  <td>Write DaVinci Resolve CSV or FCPXML markers from ranges or archive filters</td>
                  <td><code>outputPath</code>, <code>ranges?</code> or <code>filters?</code></td>
                </tr>
                <tr>
                  <th scope="row"><code>render_map_video</code></th>
                  <td>Render flight-path map overlay videos and optional tracks (max 10 inputs per call)</td>
                  <td><code>inputs</code>, <code>style?</code>, <code>view?</code>, <code>zoom?</code>, <code>trailColor?</code>, <code>hud?</code>, <code>headingFormat?</code>, <code>codec?</code>, <code>quality?</code>, <code>trackOut?</code></td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="section section-alt" aria-labelledby="config-heading">
        <div className="container">
          <div className="section-header">
            <p className="section-kicker">Client setup</p>
            <h2 id="config-heading">Configure your MCP client</h2>
            <p>
              Add Drone Path to any MCP-compatible host (such as Claude Desktop, Cursor, or Codex) and point <span className="inline-code">--allow-root</span> at the folders containing your DJI recordings. Disconnected external drives passed to <span className="inline-code">--allow-root</span> are tolerated at startup, and the Desktop app&apos;s <strong>Share &amp; Connect → Connect AI Assistants</strong> tab can also generate ready-to-paste JSON and Codex snippets. Diagnostics go to <span className="inline-code">stderr</span> with absolute filesystem paths redacted.
            </p>
          </div>

          <div className="card-grid-2">
            <pre className="code-block" aria-label="Sample mcpServers JSON configuration">
              <code>
{`{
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
}`}
              </code>
            </pre>

            <div className="table-scroll" role="region" aria-label="MCP server flags and environment variables" tabIndex={0}>
              <table className="spec-table">
                <caption>Server options and environment variables</caption>
                <thead>
                  <tr>
                    <th scope="col">Option / Env</th>
                    <th scope="col">Requirement</th>
                    <th scope="col">Purpose</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <th scope="row"><code>--allow-root &lt;dir...&gt;</code></th>
                    <td>Required</td>
                    <td>One or more existing directories confining all tool inputs and outputs</td>
                  </tr>
                  <tr>
                    <th scope="row"><code>--archive-db &lt;path&gt;</code></th>
                    <td>Optional</td>
                    <td>Override the default per-user SQLite archive database path</td>
                  </tr>
                  <tr>
                    <th scope="row"><code>DRONE_PATH_MCP_ALLOW_OVERWRITE</code></th>
                    <td>Optional (<span className="inline-code">1</span> / <span className="inline-code">true</span>)</td>
                    <td>Allow <span className="inline-code">clip_extract_keyframes</span>, <span className="inline-code">clip_extract_contact_sheet</span>, <span className="inline-code">export_markers</span>, and <span className="inline-code">render_map_video</span> to overwrite existing files</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="mcp-skill-heading">
        <div className="container">
          <div className="section-header">
            <p className="section-kicker">AI agent skill</p>
            <h2 id="mcp-skill-heading">Pair with the Drone Path skill—or use it standalone</h2>
            <p>
              Add <span className="inline-code">SKILL.md</span> to your agent&apos;s skills folder for task-oriented archive, keyframe, telemetry, and map-rendering workflows. It prefers connected MCP tools when configured, and works out of the box with no separate Drone Path install by running <span className="inline-code">npx drone-path@latest</span> on demand.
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

      <section className="section section-alt" aria-labelledby="security-heading">
        <div className="container">
          <div className="section-header">
            <p className="section-kicker">Safety boundaries</p>
            <h2 id="security-heading">Where MCP tools can read and write</h2>
            <p>
              Every file and directory argument accepted by an MCP tool is validated before any read, FFmpeg invocation, or file write occurs.
            </p>
          </div>

          <div className="card-grid-2">
            <article className="card">
              <h3>Required --allow-root directories</h3>
              <p>
                Pass at least one existing directory to <span className="inline-code">--allow-root &lt;dir...&gt;</span>. The server uses <span className="inline-code">realpath</span> to resolve each root. It checks that inputs, discovered clips, and planned outputs are inside those roots after resolving symlinks and <span className="inline-code">..</span> segments.
              </p>
            </article>

            <article className="card">
              <h3>Archive protection and overwrite rules</h3>
              <p>
                Archive queries return only clips inside the allowed roots. Tools cannot overwrite the SQLite archive database or its <span className="inline-code">-wal</span>, <span className="inline-code">-shm</span>, and <span className="inline-code">-journal</span> files. <span className="inline-code">clip_extract_keyframes</span>, <span className="inline-code">clip_extract_contact_sheet</span>, <span className="inline-code">export_markers</span>, and <span className="inline-code">render_map_video</span> overwrite other files only when you set <span className="inline-code">DRONE_PATH_MCP_ALLOW_OVERWRITE=1</span>. <span className="inline-code">archive_get_sharpness</span> (<span className="inline-code">outPath</span>) never overwrites an existing file. <span className="inline-code">render_map_video</span> accepts up to 10 recordings per call.
              </p>
            </article>
          </div>
        </div>
      </section>

      <FaqSection id="mcp-faq-heading" items={mcpFaq} />
    </>
  );
}
