import Link from 'next/link';
import { ExpandableScreenshot } from '../../components/ExpandableScreenshot';
import { formatNewsDate, getNewsPosts, newsArchivePath, NEWS_FRONT_PAGE_SIZE } from '../../content/news';
import { createPageMetadata } from '../../lib/metadata';
import { NewsMarkdown } from './NewsMarkdown';
import { NewsPostList } from './NewsPostList';
import styles from './news.module.css';

export const metadata = createPageMetadata({
  title: 'News',
  description: 'Release highlights and development notes from the Drone Path project.',
  path: '/news/',
});

export default function NewsPage() {
  const posts = getNewsPosts();
  const [latest, ...recent] = posts.slice(0, NEWS_FRONT_PAGE_SIZE);

  return (
    <div className={styles.newsIndex}>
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
              <p className={styles.featuredSummary}>{latest.summary}</p>
              <div className={`${styles.body} ${styles.featuredBody}`}><NewsMarkdown>{latest.body}</NewsMarkdown></div>
            </div>
          </article>
        )}
        {recent.length > 0 && (
          <nav className={styles.recent} aria-labelledby="recent-posts">
            <h2 id="recent-posts">Recent posts</h2>
            <NewsPostList posts={recent} jumpToEntries />
          </nav>
        )}
        {recent.length > 0 && (
          <div className={styles.entries}>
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
          </div>
        )}
      </div>
    </div>
  );
}
