import type { Metadata } from 'next';
import Link from 'next/link';
import { WorldCatalog } from '@/components/WorldCatalog';
import { worlds } from '@/data/worlds';
import { pageMetadata, JsonLd, itemListJsonLd } from '@/lib/seo';

export const metadata: Metadata = pageMetadata(
  'Games & prototypes',
  'Play Neon Racer Tycoon and Snow Removal Simulator on Roblox, or browse our prototypes in progress.',
  '/worlds'
);

export default function WorldsPage() {
  return (
    <main id="main">
      <section className="page-hero">
        <div className="wrap page-hero-inner">
          <div className="breadcrumb">
            <Link href="/">HOME</Link> / GAMES
          </div>
          <span className="section-kicker">GAMES & PROTOTYPES</span>
          <h1 className="title-xl">
            Live games and
            <br />
            builds in progress.
          </h1>
          <p className="lead">
            Jump into Neon Racer Tycoon or Snow Removal Simulator on Roblox, or browse the
            prototypes we’re still tuning.
          </p>
          <div className="tag-row" style={{ marginTop: 22 }}>
            <span className="tag tag-acid">2 live Roblox games</span>
            <span className="tag">5 concepts & prototypes</span>
          </div>
        </div>
      </section>
      <section className="content-section">
        <div className="wrap">
          <WorldCatalog worlds={worlds} />
          <div className="callout" style={{ marginTop: 34 }}>
            Playing on a tablet or phone? Check our quick guide to{' '}
            <Link href="/gear#tablet-kb-mouse" style={{ textDecoration: 'underline' }}>
              Bluetooth keyboard &amp; mouse setups and phone stands
            </Link>{' '}
            for smoother controls.
          </div>
        </div>
      </section>
      <JsonLd data={itemListJsonLd(worlds.map((w) => ({ name: w.title, url: `/worlds/${w.slug}` })))} />
    </main>
  );
}
