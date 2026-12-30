export const dynamic = 'force-static';

const LLMS_TXT = `# Drone Path

> Local-first flight-path map overlays, spatial SQLite archive, and stdio Model Context Protocol (MCP) server for DJI drone recordings. MIT-licensed open-source software by Manuel Warum.

Drone Path reads embedded DJI CAM meta (DVTM protobuf) from MP4 recordings or telemetry from a matching \`.SRT\` file. It uses recorded telemetry timestamps and leaves gaps in the flight path where telemetry is missing. Every exported map video matches the source recording's exact frame count and frame rate.

- **Latest highlighted release:** [v3.0.0](https://github.com/MrManny/drone-path/releases/tag/v3.0.0) — Lean default archive \`--json\` output (\`--fields\`), interval keyframe extraction (\`extract-frame --range\`), telemetry-annotated contact sheets (\`contact-sheet --telemetry\`), photo thumbnails and GPX/GeoJSON/KML/KMZ photo track exports, plus Map-First Atlas and unified Player right-rail refresh.
- **Quick start (CLI):** \`npx drone-path "my-flight.mp4"\`
- **Quick start (MCP):** \`npx drone-path mcp --allow-root /path/to/footage\`

## Site Pages

- [Overview](https://dronepath.dev/): Project overview, Desktop Archive spotlight, DJI telemetry extraction (DVTM and \`.SRT\`), map rendering styles, supported export formats, and release highlights.
- [Desktop app](https://dronepath.dev/desktop/): Electron app for Windows (NSIS / portable) and Linux (AppImage) featuring **Atlas** (Map-First browsing with preview thumbnails, unified Filters popover, split Open/Export button, Landmark Shots with camera view cones, custom flight names), **Player** (Side-by-Side/PiP/3D playback, JPEG previews with photo track export, Save Still Frame, unified Map/Shots/Studio right rail), and **Share & Connect** (multi-flight exports with live map preview and Connect AI Assistants MCP setup).
- [CLI & spatial archive](https://dronepath.dev/cli/): Command-line reference for Windows, Linux, and macOS (Node.js 24 or 26) covering batch map rendering, track exports (including photo GPX/GeoJSON/KML/KMZ), lean default archive \`--json\` output (\`--fields\`), keyframe extraction (\`--at\`, \`--range\`, \`--sharpness\`), tiled JPEG contact sheets (\`--telemetry\`), clip-wide sharpness timelines, and the \`node:sqlite\` spatial archive.
- [MCP server](https://dronepath.dev/mcp/): Root-confined stdio JSON-RPC 2.0 Model Context Protocol server exposing 15 structured tools for AI agents (Claude Desktop, Cursor, and other MCP hosts).
- [News](https://dronepath.dev/news/): Drone Path release highlights and development notes.
- [Examples](https://dronepath.dev/examples/): Real-world Drone Path reports documenting workflows.

## Machine-Readable & Source Links

- [Full plain-text documentation](https://dronepath.dev/llms-full.txt): Consolidated Markdown reference of Desktop Archive features, CLI flags, archive commands, MCP configuration, and all 15 MCP tools.
- [Sitemap](https://dronepath.dev/sitemap.xml): XML sitemap of all pages and screenshots.
- [GitHub repository](https://github.com/MrManny/drone-path): Source code, issue tracker, and full CLI manual (\`docs/user/cli.md\`).
- [AI agent skill (\`SKILL.md\`)](https://github.com/MrManny/drone-path/blob/main/skills/drone-path/SKILL.md): Ready-to-use agent skill that prefers connected MCP tools and works out of the box with \`npx drone-path@latest\` (no separate install required).
- [Releases](https://github.com/MrManny/drone-path/releases): Packaged desktop downloads and release notes.
`;

export function GET() {
  return new Response(LLMS_TXT, {
    headers: {
      'Content-Type': 'text/markdown; charset=utf-8',
    },
  });
}
