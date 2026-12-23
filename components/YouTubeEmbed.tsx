'use client';

import { useState } from 'react';
import styles from './YouTubeEmbed.module.css';

interface YouTubeEmbedProps {
  videoId: string;
  title: string;
  watchUrl: string;
  posterSrc?: string;
  posterAlt?: string;
}

export function YouTubeEmbed({
  videoId,
  title,
  watchUrl,
  posterSrc,
  posterAlt,
}: YouTubeEmbedProps) {
  const [loaded, setLoaded] = useState(false);
  const thumbnailUrl = posterSrc ?? `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`;

  return (
    <figure className={styles.wrapper}>
      <div className={styles.frame}>
        {loaded ? (
          <iframe
            className={styles.iframe}
            src={`https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0`}
            title={title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
            loading="lazy"
            referrerPolicy="strict-origin-when-cross-origin"
          />
        ) : (
          <button
            type="button"
            className={styles.facade}
            onClick={() => setLoaded(true)}
            aria-label={`Play video: ${title} (loads YouTube embed)`}
          >
            <img
              className={styles.poster}
              src={thumbnailUrl}
              alt={posterAlt ?? title}
            />
            <span className={styles.scrim} aria-hidden="true" />
            <span className={styles.playButton} aria-hidden="true">
              <svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor">
                <path d="M8 5.5v13l10.5-6.5L8 5.5z" />
              </svg>
            </span>
          </button>
        )}
      </div>
      <figcaption className={styles.caption}>
        <span>{loaded ? 'Playing via youtube-nocookie.com.' : 'Click to load the YouTube player.'}</span>
        <a href={watchUrl} target="_blank" rel="noopener noreferrer">
          Watch on YouTube
        </a>
      </figcaption>
    </figure>
  );
}
