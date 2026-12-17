import Link from 'next/link';
import { ExpandableScreenshot } from '../../components/ExpandableScreenshot';
import { formatNewsDate, getNewsPosts, newsArchivePath, NEWS_FRONT_PAGE_SIZE } from '../../content/news';
import {
  createBreadcrumbJsonLd,
  createPageMetadata,
  serializeJsonLd,
} from '../../lib/metadata';
import { NewsMarkdown } from './NewsMarkdown';
import styles from './news.module.css';

export const metadata = createPageMetadata({
  title: 'Release Notes & News',
  description:
    'Release highlights, 3D flight replay updates, and development notes from Drone Path, the free open-source DJI telemetry and flight map overlay project.',
  path: '/news/',
});

const newsBreadcrumbJsonLd = createBreadcrumbJsonLd([
  { name: 'Home', path: '/' },
  { name: 'News', path: '/news/' },
]);

export default function NewsPage() {
  const posts = getNewsPosts();
  const [latest, ...recent] = posts.slice(0, NEWS_FRONT_PAGE_SIZE);

  return (
    <div className={`container ${styles.newsIndex}`}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd(newsBreadcrumbJsonLd),
        }}
      />
      <header className={styles.indexHeader}>
        <h1>News</h1>
        <p>Release highlights and development notes from Drone Path.</p>
      </header>
      <div className={styles.feed}>
        {latest && (
          <article className={styles.featured} aria-labelledby="featured-news">
            {latest.image && <ExpandableScreenshot {...latest.image} frameClassName={styles.featureImage} />}
            <div className={styles.featuredCopy}>
              <div className={styles.featuredMeta}>
                <p className="section-kicker">Latest update</p>
                <time className={styles.date} dateTime={latest.date}>{formatNewsDate(latest.date)}</time>
              </div>
              <h2 id="featured-news" className={styles.entryTitle}>
                <Link href={`/news/${latest.slug}/`}>{latest.title}</Link>
              </h2>
              <div className={`${styles.body} ${styles.featuredBody}`}><NewsMarkdown>{latest.body}</NewsMarkdown></div>
            </div>
          </article>
        )}
        {recent.length > 0 && (
          <section aria-labelledby="older-news">
            <p id="older-news" className={styles.olderLabel}>
              Older news <span aria-hidden="true">↓</span>
            </p>
            {recent.map((post) => (
              <article
                className={styles.entry}
                id={`post-${post.slug}`}
                key={post.slug}
                aria-labelledby={`news-title-${post.slug}`}
                tabIndex={-1}
              >
                <header className={styles.entryHeader}>
                  <time className={styles.date} dateTime={post.date}>{formatNewsDate(post.date)}</time>
                  <h2 id={`news-title-${post.slug}`} className={styles.entryTitle}>
                    <Link href={`/news/${post.slug}/`}>{post.title}</Link>
                  </h2>
                </header>
                <div className={styles.body}><NewsMarkdown>{post.body}</NewsMarkdown></div>
              </article>
            ))}
            {posts.length > NEWS_FRONT_PAGE_SIZE && (
              <nav aria-label="News archive" className={styles.pagination}>
                <Link href={newsArchivePath(1)}>Older posts →</Link>
              </nav>
            )}
          </section>
        )}
      </div>
    </div>
  );
}
