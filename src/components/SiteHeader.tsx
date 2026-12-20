'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';

const links = [
  { href: '/worlds', label: 'Worlds' },
  { href: '/tools', label: 'Tools' },
  { href: '/guides', label: 'Guides' },
  { href: '/gear', label: 'Gear' },
  { href: '/studio', label: 'Studio' },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  return (
    <header className="site-header">
      <div className="header-inner">
        <Link href="/" className="brand" aria-label="Blox Design World home" onClick={() => setOpen(false)}>
          <span className="brand-mark" aria-hidden="true">
            <svg viewBox="0 0 40 40">
              <path d="M7 12 20 5l13 7v16l-13 7L7 28z" />
              <path d="m7 12 13 7 13-7M20 19v16M13 9l13 7v7l-6 3-7-4z" />
            </svg>
          </span>
          <span className="brand-name">
            BLOX DESIGN
            <br />
            <b>WORLD</b>
          </span>
        </Link>
        <button
          className="menu-toggle"
          type="button"
          aria-expanded={open}
          aria-controls="primary-nav"
          onClick={() => setOpen(!open)}
        >
          <span>{open ? 'Close' : 'Menu'}</span>
          <i aria-hidden="true">{open ? '−' : '+'}</i>
        </button>
        <nav id="primary-nav" className={`primary-nav ${open ? 'is-open' : ''}`} aria-label="Primary navigation">
          {links.map((item) => {
            const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? 'page' : undefined}
                onClick={() => setOpen(false)}
              >
                {item.label}
                <span className="nav-tick" aria-hidden="true">↗</span>
              </Link>
            );
          })}
          <Link className="nav-contact" href="/studio#contact" onClick={() => setOpen(false)}>
            Contact <span aria-hidden="true">→</span>
          </Link>
        </nav>
      </div>
      <div className="header-rule" aria-hidden="true">
        <span>ROBLOX SIMULATORS & TYCOONS</span>
        <span>LIVE BUILDS & CALCULATORS</span>
      </div>
    </header>
  );
}
