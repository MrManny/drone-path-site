import Link from 'next/link';
import { formatExampleDate, getExamples } from '../../content/examples';
import {
  createBreadcrumbJsonLd,
  createPageMetadata,
  serializeJsonLd,
} from '../../lib/metadata';
import styles from './examples.module.css';

export const metadata = createPageMetadata({
  title: 'Examples',
  description:
    'Real-world reports showing how Drone Path footage was reviewed, cut, and exported using the Desktop app or OpenCode with Strata.',
  path: '/examples/',
});

const examplesBreadcrumbJsonLd = createBreadcrumbJsonLd([
  { name: 'Home', path: '/' },
  { name: 'Examples', path: '/examples/' },
]);

export default function ExamplesPage() {
  const examples = getExamples();

  return (
    <div className={`container ${styles.examplesIndex}`}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd(examplesBreadcrumbJsonLd),
        }}
      />
      <header className={styles.indexHeader}>
        <h1>Examples</h1>
        <p>
          Real-world uses of Drone Path—why a flight was cut, how it was put together with the Desktop app or OpenCode + Strata, and the finished video.
        </p>
      </header>

      {examples.length === 0 ? (
        <section className={styles.emptyState} aria-label="No examples published yet">
          <p>The first report is on the way.</p>
          <p>
            Add a Markdown file under <code>content/examples/</code> with{' '}
            <code>title</code>, <code>date</code>, <code>summary</code>, and optional{' '}
            <code>image</code> and <code>youtube</code> front matter to publish it here.
          </p>
        </section>
      ) : (
        <div className={styles.grid}>
          {examples.map((example) => {
            const thumbSrc =
              example.image?.src ??
              (example.youtubeId
                ? `https://i.ytimg.com/vi/${example.youtubeId}/hqdefault.jpg`
                : undefined);
            const thumbAlt = example.image?.alt ?? example.title;

            return (
              <article className={styles.card} key={example.slug}>
                {thumbSrc && (
                  <Link href={`/examples/${example.slug}/`} className={styles.cardImage}>
                    <img src={thumbSrc} alt={thumbAlt} />
                  </Link>
                )}
                <div className={styles.cardCopy}>
                  <div className={styles.meta}>
                    <time className={styles.date} dateTime={example.date}>
                      {formatExampleDate(example.date)}
                    </time>
                    {example.youtubeId && (
                      <span className={styles.videoBadge}>Video</span>
                    )}
                  </div>
                  <h2 className={styles.cardTitle}>
                    <Link href={`/examples/${example.slug}/`}>{example.title}</Link>
                  </h2>
                  <p className={styles.cardSummary}>{example.summary}</p>
                  <div className={styles.cardFooter}>
                    <Link href={`/examples/${example.slug}/`}>Read report →</Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
