import type { MetadataRoute } from 'next';
import { getNewsArchivePageCount, getNewsPosts, newsArchivePath } from '../content/news';
import { SITE_URL } from '../lib/metadata';

export const dynamic = 'force-static';

const LAST_MODIFIED = '2026-12-07';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = SITE_URL;
  const newsPosts = getNewsPosts();

  return [
    {
      url: `${baseUrl}/`,
      lastModified: LAST_MODIFIED,
      changeFrequency: 'weekly',
      priority: 1.0,
      images: [
        `${baseUrl}/images/app-archive-workspace.jpg`,
        `${baseUrl}/images/app-archive-point-search.jpg`,
        `${baseUrl}/images/app-review-3d-trees.jpg`,
        `${baseUrl}/images/example-map-satellite.jpg`,
        `${baseUrl}/images/example-map-topo-hud.jpg`,
      ],
    },
    {
      url: `${baseUrl}/desktop/`,
      lastModified: LAST_MODIFIED,
      changeFrequency: 'weekly',
      priority: 0.9,
      images: [
        `${baseUrl}/images/app-archive-workspace.jpg`,
        `${baseUrl}/images/app-archive-point-search.jpg`,
        `${baseUrl}/images/app-review-3d-trees.jpg`,
        `${baseUrl}/images/app-review-split.jpg`,
        `${baseUrl}/images/app-review-overlay.jpg`,
        `${baseUrl}/images/app-review-map-appearance.jpg`,
        `${baseUrl}/images/app-export-form.jpg`,
      ],
    },
    {
      url: `${baseUrl}/cli/`,
      lastModified: LAST_MODIFIED,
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
      lastModified: LAST_MODIFIED,
      changeFrequency: 'weekly',
      priority: 0.9,
      images: [`${baseUrl}/images/app-archive-workspace.jpg`],
    },
    { url: `${baseUrl}/news/` },
    ...newsPosts.map((post) => ({
      url: `${baseUrl}/news/${post.slug}/`,
    })),
    ...Array.from({ length: getNewsArchivePageCount(newsPosts.length) }, (_, index) => ({
      url: `${baseUrl}${newsArchivePath(index + 1)}`,
    })),
  ];
}
