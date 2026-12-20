import type { Metadata } from 'next';
import Link from 'next/link';
import { EggHatchCalculator } from '@/components/calculators/EggHatchCalculator';
import { JsonLd, pageMetadata } from '@/lib/seo';

export const metadata: Metadata = pageMetadata(
  'Roblox Egg Hatch Odds Calculator (2026) — Real Drop Probability',
  'Check your real chance of pulling a rare pet before spending all your coins or gems in any Roblox simulator.',
  '/tools/egg-hatch-odds-calculator'
);

export default function EggHatchOddsPage() {
  return (
    <main id="main">
      <section className="page-hero">
        <div className="wrap page-hero-inner">
          <div className="breadcrumb">
            <Link href="/">HOME</Link> / <Link href="/tools">CALCULATORS</Link> / EGG HATCH ODDS
          </div>
          <span className="section-kicker">ROBLOX RNG TOOL</span>
          <h1 className="title-xl">
            What are your real
            <br />
            egg hatch odds?
          </h1>
          <p className="lead">
            Opening 100 eggs at 1% does not equal a 100% guarantee. Plug in the drop rate and your
            hatch count to see your real shot before draining your bank.
          </p>
        </div>
      </section>

      <section className="content-section">
        <div className="wrap" style={{ maxWidth: 880 }}>
          <EggHatchCalculator />

          <div className="article-body" style={{ marginTop: 42 }}>
            <h2>Why 100 eggs at 1% is only ~63%</h2>
            <p>
              Every egg is an independent roll. Even if a pet says <strong>1% (1 in 100)</strong>,
              missing 100 times in a row happens about 37% of the time. If you want a{' '}
              <strong>90% chance</strong> to pull it before you stop, you actually need around{' '}
              <strong>230 hatches</strong>.
            </p>

            <h2>Quick answers</h2>
            <div className="faq-list">
              <details className="faq-item">
                <summary>Does this factor in luck gamepasses?</summary>
                <p>
                  Enter the boosted percentage if your game displays it. If your game only says
                  &ldquo;2x Luck&rdquo; without showing exact odds, be careful—some games only apply
                  luck boosts to specific rarity tiers.
                </p>
              </details>
              <details className="faq-item">
                <summary>What about pity counters?</summary>
                <p>
                  If a game guarantees a drop at a set hatch count, treat that pity number as your
                  worst-case cap.
                </p>
              </details>
            </div>

            <div className="related-links">
              <Link className="tag tag-acid" href="/tools/rebirth-payback-calculator">
                Rebirth payback calculator →
              </Link>
              <Link className="tag" href="/tools/gamepass-value-calculator">
                Gamepass value calculator →
              </Link>
              <Link className="tag" href="/guides/hatch-odds-without-handwaving">
                Read the full egg odds guide →
              </Link>
            </div>
          </div>
        </div>
      </section>

      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'WebApplication',
          name: 'Roblox Egg Hatch Odds Calculator',
          url: 'https://bloxdesignworld.com/tools/egg-hatch-odds-calculator',
          applicationCategory: 'UtilitiesApplication',
          operatingSystem: 'Any',
          offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
        }}
      />
    </main>
  );
}
