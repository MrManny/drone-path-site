import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { parse } from 'yaml';

export interface ExampleImage {
  src: string;
  alt: string;
  width: number;
  height: number;
}

export interface ExampleReport {
  slug: string;
  title: string;
  date: string;
  summary: string;
  body: string;
  image?: ExampleImage;
  youtube?: string;
  youtubeId?: string;
}

const examplesDirectory = join(process.cwd(), 'content', 'examples');

const YOUTUBE_ID_PATTERN = /^[a-zA-Z0-9_-]{11}$/;

export function extractYouTubeId(rawUrl: string): string | undefined {
  let parsed: URL;
  try {
    parsed = new URL(rawUrl);
  } catch {
    return undefined;
  }

  const host = parsed.hostname.replace(/^www\./, '').toLowerCase();
  let candidate: string | null = null;

  if (host === 'youtu.be') {
    candidate = parsed.pathname.split('/').filter(Boolean)[0] ?? null;
  } else if (host === 'youtube.com' || host === 'm.youtube.com' || host === 'youtube-nocookie.com') {
    if (parsed.pathname === '/watch') {
      candidate = parsed.searchParams.get('v');
    } else if (
      parsed.pathname.startsWith('/embed/') ||
      parsed.pathname.startsWith('/shorts/')
    ) {
      candidate = parsed.pathname.split('/')[2] ?? null;
    }
  }

  return candidate && YOUTUBE_ID_PATTERN.test(candidate) ? candidate : undefined;
}

function readExampleImage(value: unknown): ExampleImage | undefined {
  if (value === undefined) return undefined;
  if (!value || typeof value !== 'object') {
    throw new Error('Provide image source, alt text, width, and height.');
  }
  const { src, alt, width, height } = value as Record<string, unknown>;
  if (
    typeof src !== 'string' || !src.startsWith('/images/') ||
    typeof alt !== 'string' || !alt.trim() ||
    typeof width !== 'number' || !Number.isInteger(width) || width <= 0 ||
    typeof height !== 'number' || !Number.isInteger(height) || height <= 0
  ) {
    throw new Error('Use a local /images/ path, alt text, and positive image dimensions.');
  }
  return { src, alt: alt.trim(), width, height };
}

function readExampleYouTube(value: unknown): { youtube?: string; youtubeId?: string } {
  if (value === undefined) return {};
  if (typeof value !== 'string' || !value.trim()) {
    throw new Error('Provide a valid YouTube URL string.');
  }
  const youtube = value.trim();
  const youtubeId = extractYouTubeId(youtube);
  if (!youtubeId) {
    throw new Error('Use a standard YouTube URL (watch?v=, youtu.be/, embed/, or shorts/).');
  }
  return { youtube, youtubeId };
}

function readExampleReport(filename: string): ExampleReport {
  const slug = filename.slice(0, -3);
  try {
    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) {
      throw new Error('Use a lowercase, hyphenated filename.');
    }

    const source = readFileSync(join(examplesDirectory, filename), 'utf8');
    const frontMatter = source.match(/^\uFEFF?---[ \t]*\r?\n([\s\S]*?)^---[ \t]*\r?$/m);
    if (!frontMatter || frontMatter.index !== 0) {
      throw new Error('Start the file with YAML front matter between --- lines.');
    }

    const metadata = parse(frontMatter[1]) as Record<string, unknown> | null;
    const { title, date, summary, image, youtube } = metadata ?? {};
    if (typeof title !== 'string' || !title.trim() || typeof summary !== 'string' || !summary.trim()) {
      throw new Error('Provide a title and summary.');
    }

    if (typeof date !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(date)) {
      throw new Error('Use YYYY-MM-DD for the publication date.');
    }
    const published = new Date(date);
    if (Number.isNaN(published.getTime()) || published.toISOString().slice(0, 10) !== date) {
      throw new Error('Use a valid publication date.');
    }

    const body = source.slice(frontMatter[0].length).replace(/^\n/, '');
    if (!body.trim()) throw new Error('Add the Markdown body after the front matter.');

    return {
      slug,
      title: title.trim(),
      date,
      summary: summary.trim(),
      body,
      image: readExampleImage(image),
      ...readExampleYouTube(youtube),
    };
  } catch (cause) {
    throw new Error(`Could not load content/examples/${filename}: ${(cause as Error).message}`, { cause });
  }
}

export function getExamples(): ExampleReport[] {
  if (!existsSync(examplesDirectory)) return [];
  return readdirSync(examplesDirectory, { withFileTypes: true })
    .filter((entry) => entry.isFile() && entry.name.endsWith('.md'))
    .map((entry) => readExampleReport(entry.name))
    .sort((a, b) => b.date.localeCompare(a.date) || a.slug.localeCompare(b.slug));
}

const dateFormatter = new Intl.DateTimeFormat('en', {
  dateStyle: 'long',
  timeZone: 'UTC',
});

export function formatExampleDate(date: string) {
  return dateFormatter.format(new Date(date));
}
