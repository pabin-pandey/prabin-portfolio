'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { nav, site } from '@/content/site';
import { CloseIcon, DownloadIcon, MenuIcon } from './Icons';

export function SiteHeader() {
  const pathname = usePathname() || '/';
  const [open, setOpen] = useState(false);

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);

  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header className="site-header">
      <div className="container site-header__inner">
        <Link href="/" className="wordmark">
          <span className="wordmark__mark" aria-hidden="true">PP</span>
          <span className="wordmark__name">{site.name}</span>
        </Link>

        <nav className="nav" aria-label="Primary">
          <ul>
            {nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} aria-current={isActive(item.href) ? 'page' : undefined}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="header-actions">
          <a className="btn btn--sm btn--ghost header-resume" href={site.resume.href} download>
            <DownloadIcon />
            Résumé
          </a>
          <button
            type="button"
            className="menu-button"
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <CloseIcon /> : <MenuIcon />}
            {open ? 'Close' : 'Menu'}
          </button>
        </div>
      </div>

      <div id="mobile-nav" className="mobile-nav" hidden={!open}>
        <nav className="container" aria-label="Mobile">
          <ul>
            {[{ href: '/', label: 'Home' }, ...nav].map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={() => setOpen(false)}
                  aria-current={(item.href === '/' ? pathname === '/' : isActive(item.href)) ? 'page' : undefined}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <a className="btn" href={site.resume.href} download>
            <DownloadIcon />
            Download résumé (PDF)
          </a>
        </nav>
      </div>
    </header>
  );
}
