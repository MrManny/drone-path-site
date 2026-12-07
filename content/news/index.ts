import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { parse } from 'yaml';

interface NewsImage {
  src: string;
  alt: string;
  width: number;
  height: number;
}

export interface NewsPost {
  slug: string;
  title: string;
  date: string;
  summary: string;
  body: string;
  image?: NewsImage;
}

export const NEWS_FRONT_PAGE_SIZE = 6;
export const NEWS_ARCHIVE_PAGE_SIZE = 10;

export function getNewsArchivePageCount(postCount: number) {
  return Math.max(0, Math.ceil((postCount - NEWS_FRONT_PAGE_SIZE) / NEWS_ARCHIVE_PAGE_SIZE));
}

export function newsArchivePath(page: number): `/news/archive/${number}/` {
  return `/news/archive/${page}/`;
}

const postsDirectory = join(process.cwd(), 'content', 'news');

function readNewsImage(value: unknown): NewsImage | undefined {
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

function readNewsPost(filename: string): NewsPost {
  const slug = filename.slice(0, -3);
  try {
    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) {
      throw new Error('Use a lowercase, hyphenated filename.');
    }

    const source = readFileSync(join(postsDirectory, filename), 'utf8');
    const frontMatter = source.match(/^\uFEFF?---[ \t]*\r?\n([\s\S]*?)^---[ \t]*\r?$/m);
    if (!frontMatter || frontMatter.index !== 0) {
      throw new Error('Start the file with YAML front matter between --- lines.');
    }

    const metadata = parse(frontMatter[1]) as Record<string, unknown> | null;
    const { title, date, summary, image } = metadata ?? {};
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

    return { slug, title: title.trim(), date, summary: summary.trim(), body, image: readNewsImage(image) };
  } catch (cause) {
    throw new Error(`Could not load content/news/${filename}: ${(cause as Error).message}`, { cause });
  }
}

export function getNewsPosts(): NewsPost[] {
  return readdirSync(postsDirectory, { withFileTypes: true })
    .filter((entry) => entry.isFile() && entry.name.endsWith('.md'))
    .map((entry) => readNewsPost(entry.name))
    .sort((a, b) => b.date.localeCompare(a.date) || a.slug.localeCompare(b.slug));
}

const dateFormatter = new Intl.DateTimeFormat('en', {
  dateStyle: 'long',
  timeZone: 'UTC',
});

export function formatNewsDate(date: string) {
  return dateFormatter.format(new Date(date));
}
