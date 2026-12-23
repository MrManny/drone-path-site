'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { DronePathLogo, GitHubIcon } from './Icons';

const NAV_ITEMS = [
  { href: '/', label: 'Overview' },
  { href: '/news/', label: 'News' },
  { href: '/examples/', label: 'Examples' },
  { href: '/desktop/', label: 'Desktop app' },
  { href: '/cli/', label: 'CLI' },
  { href: '/mcp/', label: 'MCP server' },
] as const;

function normalizePath(pathname: string): string {
  if (pathname === '/' || pathname === '') return '/';
  return pathname.endsWith('/') ? pathname : `${pathname}/`;
}

export function SiteHeader() {
  const pathname = normalizePath(usePathname() ?? '/');
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>
      <header className="site-header" data-home={pathname === '/' || undefined}>
        <div className="container site-header-inner">
          <Link href="/" className="brand-link" aria-label="Drone Path home">
            <DronePathLogo size={30} />
            <span className="brand-wordmark">
              <span>drone</span>
              <span className="brand-light">&nbsp;/ path</span>
            </span>
          </Link>

          <button
            type="button"
            className="nav-toggle"
            aria-controls="primary-nav"
            aria-expanded={menuOpen}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            onClick={() => setMenuOpen((open) => !open)}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              {menuOpen ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
            </svg>
          </button>

          <nav id="primary-nav" aria-label="Primary" className="primary-nav" data-open={menuOpen}>
            <ul className="nav-list">
              {NAV_ITEMS.map((item) => {
                const isCurrent = pathname === item.href;
                const isWithinSection =
                  (item.href === '/news/' || item.href === '/examples/') &&
                  pathname.startsWith(item.href);
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="nav-link"
                      onClick={() => setMenuOpen(false)}
                      aria-current={isCurrent ? 'page' : isWithinSection ? 'true' : undefined}
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="header-actions">
            <a
              href="https://github.com/MrManny/drone-path"
              className="header-repo-link"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Drone Path on GitHub (opens in a new tab)"
            >
              <GitHubIcon size={16} />
              <span>GitHub</span>
            </a>
          </div>
        </div>
      </header>
    </>
  );
}
