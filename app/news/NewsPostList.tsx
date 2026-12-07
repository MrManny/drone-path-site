import Link from 'next/link';
import { formatNewsDate, type NewsPost } from '../../content/news';
import styles from './news.module.css';

export function NewsPostList({ posts }: { posts: NewsPost[] }) {
  return (
    <ul className={styles.posts}>
      {posts.map((post) => (
        <li className={styles.compactPost} key={post.slug}>
          <Link href={`/news/${post.slug}/`}>{post.title}</Link>
          <time className={styles.date} dateTime={post.date}>{formatNewsDate(post.date)}</time>
        </li>
      ))}
    </ul>
  );
}
