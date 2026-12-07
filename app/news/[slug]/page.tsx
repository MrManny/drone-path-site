import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { formatNewsDate, getNewsPosts } from '../../../content/news';
import { createPageMetadata } from '../../../lib/metadata';
import { NewsMarkdown } from '../NewsMarkdown';
import styles from '../news.module.css';

type NewsPostPageProps = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return getNewsPosts().map(({ slug }) => ({ slug }));
}

async function getPost(params: NewsPostPageProps['params']) {
  const { slug } = await params;
  const post = getNewsPosts().find((entry) => entry.slug === slug);
  if (!post) notFound();
  return post;
}

export async function generateMetadata({ params }: NewsPostPageProps): Promise<Metadata> {
  const post = await getPost(params);
  const metadata = createPageMetadata({
    title: post.title,
    description: post.summary,
    path: `/news/${post.slug}/`,
  });

  return {
    ...metadata,
    openGraph: { ...metadata.openGraph, type: 'article', publishedTime: post.date },
  };
}

export default async function NewsPostPage({ params }: NewsPostPageProps) {
  const post = await getPost(params);

  return (
    <article className={`container section ${styles.column}`}>
      <Link className={styles.back} href="/news/">← All news</Link>
      <header className={styles.articleHeader}>
        <time className={styles.date} dateTime={post.date}>{formatNewsDate(post.date)}</time>
        <h1 className={styles.articleTitle}>{post.title}</h1>
      </header>
      <div className={styles.body}><NewsMarkdown>{post.body}</NewsMarkdown></div>
    </article>
  );
}
