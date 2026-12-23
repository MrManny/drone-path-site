import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ExpandableScreenshot } from '../../../components/ExpandableScreenshot';
import { YouTubeEmbed } from '../../../components/YouTubeEmbed';
import { formatExampleDate, getExamples } from '../../../content/examples';
import {
  createBreadcrumbJsonLd,
  createPageMetadata,
  DEFAULT_OG_IMAGE,
  serializeJsonLd,
  SITE_URL,
} from '../../../lib/metadata';
import { NewsMarkdown } from '../../news/NewsMarkdown';
import styles from '../examples.module.css';

type ExamplePageProps = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return getExamples().map(({ slug }) => ({ slug }));
}

async function getExample(params: ExamplePageProps['params']) {
  const { slug } = await params;
  const example = getExamples().find((entry) => entry.slug === slug);
  if (!example) notFound();
  return example;
}

export async function generateMetadata({ params }: ExamplePageProps): Promise<Metadata> {
  const example = await getExample(params);
  const metadata = createPageMetadata({
    title: example.title,
    description: example.summary,
    path: `/examples/${example.slug}/`,
    ...(example.image
      ? {
          image: {
            url: example.image.src,
            width: example.image.width,
            height: example.image.height,
            alt: example.image.alt,
          },
        }
      : {}),
  });

  return {
    ...metadata,
    openGraph: { ...metadata.openGraph, type: 'article', publishedTime: example.date },
  };
}

export default async function ExampleReportPage({ params }: ExamplePageProps) {
  const example = await getExample(params);
  const pageUrl = new URL(`/examples/${example.slug}/`, SITE_URL).toString();
  const imageUrl = new URL(example.image?.src ?? DEFAULT_OG_IMAGE.url, SITE_URL).toString();
  const articleJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: example.title,
    description: example.summary,
    datePublished: example.date,
    dateModified: example.date,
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
    { name: 'Examples', path: '/examples/' },
    { name: example.title, path: `/examples/${example.slug}/` },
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
      <Link className={styles.back} href="/examples/">← All examples</Link>
      <header className={styles.articleHeader}>
        <time className={styles.date} dateTime={example.date}>
          {formatExampleDate(example.date)}
        </time>
        <h1 className={styles.articleTitle}>{example.title}</h1>
        <p className={styles.articleSummary}>{example.summary}</p>
      </header>

      {example.youtubeId && example.youtube ? (
        <YouTubeEmbed
          videoId={example.youtubeId}
          title={example.title}
          watchUrl={example.youtube}
          posterSrc={example.image?.src}
          posterAlt={example.image?.alt}
        />
      ) : (
        example.image && (
          <ExpandableScreenshot {...example.image} frameClassName={styles.heroImage} />
        )
      )}

      <div className={styles.body}>
        <NewsMarkdown>{example.body}</NewsMarkdown>
      </div>
    </article>
  );
}
