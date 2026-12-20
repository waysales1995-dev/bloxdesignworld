import type { Metadata } from 'next';
import Link from 'next/link';
import { RebirthCalculator } from '@/components/calculators/RebirthCalculator';
import { JsonLd, pageMetadata } from '@/lib/seo';

export const metadata: Metadata = pageMetadata(
  'Roblox Rebirth Payback Calculator (2026) — When Should You Rebirth?',
  'Plug in your income per second, rebirth cost, and multiplier to see the exact break-even time before resetting in any Roblox simulator.',
  '/tools/rebirth-payback-calculator'
);

export default function RebirthPaybackPage() {
  return (
    <main id="main">
      <section className="page-hero">
        <div className="wrap page-hero-inner">
          <div className="breadcrumb">
            <Link href="/">HOME</Link> / <Link href="/tools">CALCULATORS</Link> / REBIRTH PAYBACK
          </div>
          <span className="section-kicker">ROBLOX SIMULATOR TOOL</span>
          <h1 className="title-xl">
            Should you hit
            <br />
            rebirth right now?
          </h1>
          <p className="lead">
            Find your exact break-even time in seconds. Works for Snow Removal Simulator, tycoons,
            and any Roblox game that resets your coins for a permanent multiplier.
          </p>
        </div>
      </section>

      <section className="content-section">
        <div className="wrap" style={{ maxWidth: 880 }}>
          <RebirthCalculator />

          <div className="article-body" style={{ marginTop: 42 }}>
            <h2>How the rebirth math actually works</h2>
            <p>
              Most players only check how long it takes to earn back the coins they spent. The real
              number is your <strong>catch-up time</strong>: how long it takes the extra multiplier
              to beat the run you would have had if you never pressed reset.
            </p>
            <p>
              As a rule of thumb, if your break-even time is shorter than the rest of your play
              session, press rebirth immediately. If it takes longer than you plan to play today,
              only reset if the rebirth unlocks a new zone, pet slot, or faster tool.
            </p>

            <h2>Quick answers</h2>
            <div className="faq-list">
              <details className="faq-item">
                <summary>Does this work if my game increases rebirth prices each time?</summary>
                <p>
                  Yes. Just type in the exact cost shown for your next rebirth. Many simulators
                  scale rebirth costs up after every reset, so run the numbers again before your
                  next one.
                </p>
              </details>
              <details className="faq-item">
                <summary>What if rebirthing also unlocks a new world?</summary>
                <p>
                  A new world usually beats any multiplier. Even if the raw payback timer looks
                  slow, unlocking a higher-paying zone will cut your real catch-up time in half.
                </p>
              </details>
            </div>

            <div className="related-links">
              <Link className="tag tag-acid" href="/tools/egg-hatch-odds-calculator">
                Egg hatch odds calculator →
              </Link>
              <Link className="tag" href="/tools/gamepass-value-calculator">
                Gamepass value calculator →
              </Link>
              <Link className="tag" href="/worlds/snow-removal-simulator">
                Play Snow Removal Simulator ↗
              </Link>
            </div>
          </div>
        </div>
      </section>

      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'WebApplication',
          name: 'Roblox Rebirth Payback Calculator',
          url: 'https://bloxdesignworld.com/tools/rebirth-payback-calculator',
          applicationCategory: 'UtilitiesApplication',
          operatingSystem: 'Any',
          offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
        }}
      />
    </main>
  );
}
