import type { Metadata } from 'next';
import Link from 'next/link';
import { GamepassCalculator } from '@/components/calculators/GamepassCalculator';
import { JsonLd, pageMetadata } from '@/lib/seo';

export const metadata: Metadata = pageMetadata(
  'Roblox Gamepass Value Calculator (2026) — Is 2x Cash Worth It?',
  'Compare a gamepass Robux cost against the real hours of grinding it saves before spending money in any Roblox game.',
  '/tools/gamepass-value-calculator'
);

export default function GamepassValuePage() {
  return (
    <main id="main">
      <section className="page-hero">
        <div className="wrap page-hero-inner">
          <div className="breadcrumb">
            <Link href="/">HOME</Link> / <Link href="/tools">CALCULATORS</Link> / GAMEPASS VALUE
          </div>
          <span className="section-kicker">ROBUX SPENDING TOOL</span>
          <h1 className="title-xl">
            Is that gamepass
            <br />
            actually worth buying?
          </h1>
          <p className="lead">
            Compare the Robux price against how many hours of grinding the boost actually saves—so
            you don’t regret buying a pass for a game you quit in two days.
          </p>
        </div>
      </section>

      <section className="content-section">
        <div className="wrap" style={{ maxWidth: 880 }}>
          <GamepassCalculator />

          <div className="article-body" style={{ marginTop: 42 }}>
            <h2>How to judge a 2× Cash or Auto-Collect pass</h2>
            <p>
              Don’t buy a gamepass in the first 10 minutes of a new game. Play for an hour first to
              confirm the loop is actually fun—then calculate how many hours you realistically plan
              to put in. Quality-of-life passes (like auto-collect or extra equip slots) usually
              outlast raw cash boosts.
            </p>

            <div className="related-links">
              <Link className="tag tag-acid" href="/tools/rebirth-payback-calculator">
                Rebirth payback calculator →
              </Link>
              <Link className="tag" href="/tools/egg-hatch-odds-calculator">
                Egg hatch odds calculator →
              </Link>
              <Link className="tag" href="/gear">
                Studio &amp; playtest gear →
              </Link>
            </div>
          </div>
        </div>
      </section>

      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'WebApplication',
          name: 'Roblox Gamepass Value Calculator',
          url: 'https://bloxdesignworld.com/tools/gamepass-value-calculator',
          applicationCategory: 'UtilitiesApplication',
          operatingSystem: 'Any',
          offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
        }}
      />
    </main>
  );
}
