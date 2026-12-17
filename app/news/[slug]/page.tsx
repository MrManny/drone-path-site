import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { formatNewsDate, getNewsPosts } from '../../../content/news';
import {
  createBreadcrumbJsonLd,
  createPageMetadata,
  DEFAULT_OG_IMAGE,
  serializeJsonLd,
  SITE_URL,
} from '../../../lib/metadata';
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
    ...(post.image
      ? {
          image: {
            url: post.image.src,
            width: post.image.width,
            height: post.image.height,
            alt: post.image.alt,
          },
        }
      : {}),
  });

  return {
    ...metadata,
    openGraph: { ...metadata.openGraph, type: 'article', publishedTime: post.date },
  };
}

export default async function NewsPostPage({ params }: NewsPostPageProps) {
  const post = await getPost(params);
  const pageUrl = new URL(`/news/${post.slug}/`, SITE_URL).toString();
  const imageUrl = new URL(post.image?.src ?? DEFAULT_OG_IMAGE.url, SITE_URL).toString();
  const articleJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: post.title,
    description: post.summary,
    datePublished: post.date,
    dateModified: post.date,
    mainEntityOfPage: pageUrl,
    url: pageUrl,
    image: imageUrl,
    author: {
      '@type': 'Person',
      name: 'Manuel Warum',
      url: 'https://github.com/MrManny',
    },
    publisher: {
      '@type': 'Person',
      name: 'Manuel Warum',
      url: SITE_URL,
    },
  };

  const breadcrumbJsonLd = createBreadcrumbJsonLd([
    { name: 'Home', path: '/' },
    { name: 'News', path: '/news/' },
    { name: post.title, path: `/news/${post.slug}/` },
  ]);

  return (
    <article className={`container section ${styles.column}`}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd(articleJsonLd),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd(breadcrumbJsonLd),
        }}
      />
      <Link className={styles.back} href="/news/">← All news</Link>
      <header className={styles.articleHeader}>
        <time className={styles.date} dateTime={post.date}>{formatNewsDate(post.date)}</time>
        <h1 className={styles.articleTitle}>{post.title}</h1>
      </header>
      <div className={styles.body}><NewsMarkdown>{post.body}</NewsMarkdown></div>
    </article>
  );
}
