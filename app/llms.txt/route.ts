export const dynamic = 'force-static';

const LLMS_TXT = `# Drone Path

> Local-first flight-path map overlays, spatial SQLite archive, and stdio Model Context Protocol (MCP) server for DJI drone recordings. MIT-licensed open-source software by Manuel Warum.

Drone Path reads embedded DJI CAM meta (DVTM protobuf) from MP4 recordings or telemetry from a matching \`.SRT\` file. It uses recorded telemetry timestamps and leaves gaps in the flight path where telemetry is missing. Every exported map video matches the source recording's exact frame count and frame rate.

- **Latest highlighted release:** [v2.5.0](https://github.com/MrManny/drone-path/releases/tag/v2.5.0) (Bottom-docked "What filmed here?" tray with Recordings and Shots tabs, zoomable Review timeline with dynamic filmstrip stills and Distance from frame center lane, \`drone-path archive shots-at\`, and \`archive_find_shots_at_point\` MCP tool)
- **Quick start (CLI):** \`npx drone-path "my-flight.mp4"\`
- **Quick start (MCP):** \`npx drone-path mcp --allow-root /path/to/footage\`

## Site Pages

- [Overview](https://dronepath.dev/): Project overview, Desktop Archive spotlight, DJI telemetry extraction (DVTM and \`.SRT\`), map rendering styles, supported export formats, and release highlights.
- [Desktop app](https://dronepath.dev/desktop/): Electron app for Windows (NSIS / portable) and Linux (AppImage) featuring the flight explorer (watched folders, multi-flight map, "What filmed here?", duration/GPS/date/location filters, combined exports) and synchronized Review workspace (split/PiP/3D playback, live map appearance preview, full-recording video/track export).
- [CLI & spatial archive](https://dronepath.dev/cli/): Command-line reference for Windows, Linux, and macOS (Node.js 24 or 26) covering batch map rendering, track exports, keyframe extraction with \`--sharpness\`, clip-wide sharpness timelines, and the \`node:sqlite\` spatial archive.
- [MCP server](https://dronepath.dev/mcp/): Root-confined stdio JSON-RPC 2.0 Model Context Protocol server exposing 14 structured tools for AI agents (Claude Desktop, Cursor, and other MCP hosts).
- [News](https://dronepath.dev/news/): Drone Path release highlights and development notes.
- [Examples](https://dronepath.dev/examples/): Real-world Drone Path reports documenting workflows and finished cuts.

## Machine-Readable & Source Links

- [Full plain-text documentation](https://dronepath.dev/llms-full.txt): Consolidated Markdown reference of Desktop Archive features, CLI flags, archive commands, MCP configuration, and all 14 MCP tools.
- [Sitemap](https://dronepath.dev/sitemap.xml): XML sitemap of all pages and screenshots.
- [GitHub repository](https://github.com/MrManny/drone-path): Source code, issue tracker, and full CLI manual (\`docs/user/cli.md\`).
- [Releases](https://github.com/MrManny/drone-path/releases): Packaged desktop downloads and release notes.
`;

export function GET() {
  return new Response(LLMS_TXT, {
    headers: {
      'Content-Type': 'text/markdown; charset=utf-8',
    },
  });
}
