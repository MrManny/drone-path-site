import Link from 'next/link';
import { notFound } from 'next/navigation';
import {
  getNewsArchivePageCount,
  getNewsPosts,
  newsArchivePath,
  NEWS_ARCHIVE_PAGE_SIZE,
  NEWS_FRONT_PAGE_SIZE,
} from '../../../../content/news';
import {
  createBreadcrumbJsonLd,
  createPageMetadata,
  serializeJsonLd,
} from '../../../../lib/metadata';
import { NewsPostList } from '../../NewsPostList';
import styles from '../../news.module.css';

type ArchivePageProps = { params: Promise<{ page: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  const pageCount = Math.max(1, getNewsArchivePageCount(getNewsPosts().length));
  return Array.from({ length: pageCount }, (_, index) => ({ page: String(index + 1) }));
}

export async function generateMetadata({ params }: ArchivePageProps) {
  const page = Number((await params).page);
  return createPageMetadata({
    title: page === 1 ? 'News archive' : `News archive, page ${page}`,
    description: 'Browse older Drone Path release highlights and development notes.',
    path: newsArchivePath(page),
  });
}

export default async function NewsArchivePage({ params }: ArchivePageProps) {
  const { page: segment } = await params;
  const page = Number(segment);
  const posts = getNewsPosts();
  const pageCount = Math.max(1, getNewsArchivePageCount(posts.length));
  if (!/^[1-9]\d*$/.test(segment) || page > pageCount) notFound();

  const start = NEWS_FRONT_PAGE_SIZE + (page - 1) * NEWS_ARCHIVE_PAGE_SIZE;
  const archivePosts = posts.slice(start, start + NEWS_ARCHIVE_PAGE_SIZE);

  const archiveBreadcrumbJsonLd = createBreadcrumbJsonLd([
    { name: 'Home', path: '/' },
    { name: 'News', path: '/news/' },
    { name: page === 1 ? 'Archive' : `Archive, page ${page}`, path: newsArchivePath(page) },
  ]);

  return (
    <div className={`container section ${styles.column}`}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd(archiveBreadcrumbJsonLd),
        }}
      />
      <Link className={styles.back} href="/news/">← All news</Link>
      <header className={styles.articleHeader}><h1>News archive</h1></header>
      {archivePosts.length > 0 ? <NewsPostList posts={archivePosts} /> : <p>No older posts yet.</p>}
      {pageCount > 1 && (
        <nav aria-label="News archive pages" className={styles.pagination}>
          {page > 1 && <Link href={newsArchivePath(page - 1)}>← Newer posts</Link>}
          <span>Page {page} of {pageCount}</span>
          {page < pageCount && <Link href={newsArchivePath(page + 1)}>Older posts →</Link>}
        </nav>
      )}
    </div>
  );
}
