'use client';

import { useRef, useState, type MouseEvent } from 'react';
import styles from './ExpandableScreenshot.module.css';

interface ExpandableScreenshotProps {
  src: string;
  alt: string;
  width: number;
  height: number;
  loading?: 'eager' | 'lazy';
  frameClassName?: string;
}

export function ExpandableScreenshot({
  src,
  alt,
  width,
  height,
  loading,
  frameClassName = 'media-frame',
}: ExpandableScreenshotProps) {
  const trigger = useRef<HTMLAnchorElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const [isOpen, setIsOpen] = useState(false);

  function openPreview(event: MouseEvent<HTMLAnchorElement>) {
    const preview = dialog.current;
    if (!preview?.showModal || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

    event.preventDefault();
    preview.showModal();
    setIsOpen(true);
  }

  return (
    <>
      <a
        ref={trigger}
        href={src}
        className={`${styles.trigger} ${frameClassName}`}
        aria-label={`Enlarge screenshot: ${alt}`}
        aria-haspopup="dialog"
        onClick={openPreview}
      >
        <img src={src} alt={alt} width={width} height={height} loading={loading} />
        <span className={styles.hint} aria-hidden="true">
          <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M10 2h4v4M14 2l-4 4M6 14H2v-4m0 4 4-4" />
          </svg>
          Enlarge
        </span>
      </a>
      <dialog
        ref={dialog}
        className={styles.dialog}
        aria-label="Screenshot preview"
        onClick={(event) => {
          if (event.target === event.currentTarget) event.currentTarget.close();
        }}
        onClose={() => {
          setIsOpen(false);
          trigger.current?.focus({ preventScroll: true });
        }}
      >
        <div className={styles.toolbar}>
          <button
            type="button"
            aria-label="Close preview"
            title="Close"
            onClick={() => dialog.current?.close()}
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" aria-hidden="true">
              <path d="M3.5 3.5l9 9M12.5 3.5l-9 9" />
            </svg>
          </button>
        </div>
        {isOpen && <img className={styles.original} src={src} alt={alt} width={width} height={height} />}
      </dialog>
    </>
  );
}
