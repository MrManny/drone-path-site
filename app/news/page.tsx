import Link from 'next/link';
import { ExpandableScreenshot } from '../../components/ExpandableScreenshot';
import { formatNewsDate, getNewsPosts, newsArchivePath, NEWS_FRONT_PAGE_SIZE } from '../../content/news';
import { createPageMetadata } from '../../lib/metadata';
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
              <h2 id="featured-news">{latest.title}</h2>
              <p className={styles.featuredSummary}>{latest.summary}</p>
              <Link className="card-link" href={`/news/${latest.slug}/`} aria-label={`Read the update: ${latest.title}`}>
                Read the update <span aria-hidden="true">→</span>
              </Link>
            </div>
          </article>
        )}
        {recent.length > 0 && (
          <section className={styles.recent} aria-labelledby="recent-posts">
            <h2 id="recent-posts">Recent posts</h2>
            <NewsPostList posts={recent} showSummaries />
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
