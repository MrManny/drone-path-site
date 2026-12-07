import Link from 'next/link';
import { formatNewsDate, type NewsPost } from '../../content/news';
import styles from './news.module.css';

export function NewsPostList({
  posts,
  jumpToEntries = false,
}: {
  posts: NewsPost[];
  jumpToEntries?: boolean;
}) {
  return (
    <ul className={styles.posts}>
      {posts.map((post) => (
        <li className={jumpToEntries ? styles.recentPost : styles.compactPost} key={post.slug}>
          {jumpToEntries ? (
            <a href={`#post-${post.slug}`}>{post.title}</a>
          ) : (
            <Link href={`/news/${post.slug}/`}>{post.title}</Link>
          )}
          <time className={styles.date} dateTime={post.date}>{formatNewsDate(post.date)}</time>
          {jumpToEntries && <p>{post.summary}</p>}
        </li>
      ))}
    </ul>
  );
}
