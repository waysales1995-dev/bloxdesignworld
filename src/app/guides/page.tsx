import type { Metadata } from 'next';
import Link from 'next/link';
import { guides } from '@/data/guides';
import { pageMetadata, JsonLd, itemListJsonLd } from '@/lib/seo';

export const metadata: Metadata = pageMetadata(
  'Guides & devlogs',
  'Short write-ups on progression math, tycoon layouts, and small fixes that keep players playing.',
  '/guides'
);

export default function GuidesPage() {
  return (
    <main id="main">
      <section className="page-hero">
        <div className="wrap page-hero-inner">
          <div className="breadcrumb">
            <Link href="/">HOME</Link> / GUIDES
          </div>
          <span className="section-kicker">GUIDES & DEVLOGS</span>
          <h1 className="title-xl">
            Playtest notes and
            <br />
            tuning guides.
          </h1>
          <p className="lead">
            Short write-ups on progression math, tycoon layouts, and small fixes that keep players
            playing.
          </p>
        </div>
      </section>
      <section className="content-section">
        <div className="wrap">
          <div className="guide-list">
            {guides.map((g) => (
              <article className="guide-row" key={g.slug}>
                <span className="guide-no">{g.number}</span>
                <div>
                  <span className="eyebrow">
                    {g.category} / {g.readTime}
                  </span>
                  <h2>
                    <Link href={`/guides/${g.slug}`}>{g.title}</Link>
                  </h2>
                  <p>{g.deck}</p>
                  <Link className="text-link" href={`/guides/${g.slug}`}>
                    Read guide <span>→</span>
                  </Link>
                </div>
                <span aria-hidden="true" style={{ color: 'var(--coral)' }}>
                  ↗
                </span>
              </article>
            ))}
          </div>
          <div className="callout" style={{ marginTop: 38 }}>
            These notes cover design and tuning basics, not official Roblox policy. If your game
            sells paid random items, double-check Roblox’s current rules before publishing.
          </div>
        </div>
      </section>
      <JsonLd data={itemListJsonLd(guides.map((g) => ({ name: g.title, url: `/guides/${g.slug}` })))} />
    </main>
  );
}
