'use client';

import { useRef, useState, type ReactNode } from 'react';
import styles from './CodeBlock.module.css';

interface CodeBlockProps {
  children?: ReactNode;
}

export function CodeBlock({ children }: CodeBlockProps) {
  const preRef = useRef<HTMLPreElement>(null);
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    const text = (preRef.current?.textContent ?? '').replace(/\n$/, '');
    if (!text) return;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard API may be unavailable in restricted contexts.
    }
  }

  return (
    <div className={styles.wrapper}>
      <button
        type="button"
        className={styles.copyButton}
        onClick={handleCopy}
        aria-label={copied ? 'Copied to clipboard' : 'Copy code block'}
        aria-live="polite"
      >
        {copied ? 'Copied' : 'Copy'}
      </button>
      <pre ref={preRef} className={styles.pre}>
        {children}
      </pre>
    </div>
  );
}
