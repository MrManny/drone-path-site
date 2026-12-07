import Link from 'next/link';
import { HeroContourBackdrop } from '../../components/Icons';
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
  const [latest, ...expandable] = posts.slice(0, 3);
  const compact = posts.slice(3, NEWS_FRONT_PAGE_SIZE);

  return (
    <>
      <section className="hero" aria-labelledby="news-heading">
        <HeroContourBackdrop />
        <div className="container hero-grid-single">
          <h1 id="news-heading">News</h1>
          <p className="hero-lead">Release highlights and development notes from Drone Path.</p>
        </div>
      </section>
      <div className={`container ${styles.column} ${styles.feed}`}>
        {latest && (
          <article className={styles.featured}>
            <header className={styles.featuredHeader}>
              <time className={styles.date} dateTime={latest.date}>{formatNewsDate(latest.date)}</time>
              <h2><Link href={`/news/${latest.slug}/`}>{latest.title}</Link></h2>
            </header>
            <div className={styles.body}><NewsMarkdown>{latest.body}</NewsMarkdown></div>
          </article>
        )}
        {expandable.length > 0 && (
          <section className={styles.earlier} aria-labelledby="earlier-posts">
            <h2 id="earlier-posts">Earlier posts</h2>
            {expandable.map((post) => (
              <details key={post.slug} className={styles.preview}>
                <summary className={styles.disclosure}>
                  <span>
                    <time className={styles.date} dateTime={post.date}>{formatNewsDate(post.date)}</time>
                    <span className={styles.disclosureTitle}>{post.title}</span>
                  </span>
                  <span className={styles.disclosureIcon} aria-hidden="true" />
                </summary>
                <div className={styles.expandedPost}>
                  <div className={styles.body}><NewsMarkdown>{post.body}</NewsMarkdown></div>
                  <Link href={`/news/${post.slug}/`} aria-label={`Open post: ${post.title}`}>Open post →</Link>
                </div>
              </details>
            ))}
            {compact.length > 0 && <NewsPostList posts={compact} />}
          </section>
        )}
        {posts.length > NEWS_FRONT_PAGE_SIZE && (
          <nav aria-label="News archive" className={styles.pagination}>
            <Link href={newsArchivePath(1)}>Older posts →</Link>
          </nav>
        )}
      </div>
    </>
  );
}
