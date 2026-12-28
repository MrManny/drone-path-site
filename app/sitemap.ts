import { execFileSync } from 'node:child_process';
import type { MetadataRoute } from 'next';
import { getExamples } from '../content/examples';
import {
  getNewsArchivePageCount,
  getNewsPosts,
  NEWS_ARCHIVE_PAGE_SIZE,
  NEWS_FRONT_PAGE_SIZE,
  newsArchivePath,
} from '../content/news';
import { SITE_URL } from '../lib/metadata';

export const dynamic = 'force-static';

function getSiteLastModified(fallback?: string): string {
  try {
    const commitDate = execFileSync('git', ['log', '-1', '--format=%cs'], {
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'ignore'],
    }).trim();
    if (/^\d{4}-\d{2}-\d{2}$/.test(commitDate)) {
      return commitDate;
    }
  } catch {
    // Fall back when git metadata is unavailable.
  }
  return fallback ?? new Date().toISOString().slice(0, 10);
}

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = SITE_URL;
  const newsPosts = getNewsPosts();
  const examples = getExamples();
  const latestNewsDate = newsPosts[0]?.date;
  const latestExampleDate = examples[0]?.date;
  const siteLastModified = getSiteLastModified(latestNewsDate);

  return [
    {
      url: `${baseUrl}/`,
      lastModified: siteLastModified,
      changeFrequency: 'weekly',
      priority: 1.0,
      images: [
        `${baseUrl}/images/app-archive-compact.jpg`,
        `${baseUrl}/images/app-review-photo.jpg`,
        `${baseUrl}/images/app-archive-workspace.jpg`,
        `${baseUrl}/images/app-archive-point-search.jpg`,
        `${baseUrl}/images/app-share-connect.jpg`,
        `${baseUrl}/images/app-review-3d-trees.jpg`,
        `${baseUrl}/images/example-map-satellite.jpg`,
        `${baseUrl}/images/example-map-topo-hud.jpg`,
      ],
    },
    {
      url: `${baseUrl}/desktop/`,
      lastModified: siteLastModified,
      changeFrequency: 'weekly',
      priority: 0.9,
      images: [
        `${baseUrl}/images/app-archive-workspace.jpg`,
        `${baseUrl}/images/app-archive-point-search.jpg`,
        `${baseUrl}/images/app-share-connect.jpg`,
        `${baseUrl}/images/app-review-3d-trees.jpg`,
        `${baseUrl}/images/app-review-split.jpg`,
        `${baseUrl}/images/app-review-photo.jpg`,
        `${baseUrl}/images/app-review-overlay.jpg`,
        `${baseUrl}/images/app-review-map-appearance.jpg`,
        `${baseUrl}/images/app-export-form.jpg`,
      ],
    },
    {
      url: `${baseUrl}/cli/`,
      lastModified: siteLastModified,
      changeFrequency: 'weekly',
      priority: 0.9,
      images: [
        `${baseUrl}/images/example-source-frame.jpg`,
        `${baseUrl}/images/example-map-topo-hud.jpg`,
        `${baseUrl}/images/example-map-satellite.jpg`,
      ],
    },
    {
      url: `${baseUrl}/mcp/`,
      lastModified: siteLastModified,
      changeFrequency: 'weekly',
      priority: 0.9,
      images: [`${baseUrl}/images/app-archive-workspace.jpg`],
    },
    {
      url: `${baseUrl}/examples/`,
      ...(latestExampleDate
        ? { lastModified: latestExampleDate }
        : { lastModified: siteLastModified }),
    },
    ...examples.map((example) => ({
      url: `${baseUrl}/examples/${example.slug}/`,
      lastModified: example.date,
      ...(example.image ? { images: [`${baseUrl}${example.image.src}`] } : {}),
    })),
    {
      url: `${baseUrl}/news/`,
      ...(latestNewsDate ? { lastModified: latestNewsDate } : {}),
    },
    ...newsPosts.map((post) => ({
      url: `${baseUrl}/news/${post.slug}/`,
      lastModified: post.date,
    })),
    ...Array.from({ length: getNewsArchivePageCount(newsPosts.length) }, (_, index) => {
      const pageFirstPost = newsPosts[NEWS_FRONT_PAGE_SIZE + index * NEWS_ARCHIVE_PAGE_SIZE];
      const archiveLastModified = pageFirstPost?.date ?? latestNewsDate;
      return {
        url: `${baseUrl}${newsArchivePath(index + 1)}`,
        ...(archiveLastModified ? { lastModified: archiveLastModified } : {}),
      };
    }),
  ];
}
