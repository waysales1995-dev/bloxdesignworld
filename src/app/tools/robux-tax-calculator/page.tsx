import type { Metadata } from 'next';
import Link from 'next/link';
import { RobuxTaxCalculator } from '@/components/calculators/RobuxTaxCalculator';
import { JsonLd, pageMetadata } from '@/lib/seo';

export const metadata: Metadata = pageMetadata(
  'Robux Tax Calculator (2026) — 30% Fee & Before/After Tax',
  'Calculate exactly how much Robux you keep after Roblox’s 30% fee on gamepasses and developer products, or find what price to set to cover tax.',
  '/tools/robux-tax-calculator'
);

export default function RobuxTaxPage() {
  return (
    <main id="main">
      <section className="page-hero">
        <div className="wrap page-hero-inner">
          <div className="breadcrumb">
            <Link href="/">HOME</Link> / <Link href="/tools">CALCULATORS</Link> / ROBUX TAX
          </div>
          <span className="section-kicker">ROBLOX FEE TOOL</span>
          <h1 className="title-xl">
            Robux tax
            <br />
            calculator.
          </h1>
          <p className="lead">
            See exactly how much Robux you keep after Roblox’s 30% marketplace fee, or work
            backward to find the exact listing price to cover tax.
          </p>
        </div>
      </section>

      <section className="content-section">
        <div className="wrap" style={{ maxWidth: 880 }}>
          <RobuxTaxCalculator />

          <div className="article-body" style={{ marginTop: 42 }}>
            <h2>Quick reference (Gamepasses &amp; Dev Products — 30% Fee)</h2>
            <p>
              For gamepasses, developer products, private servers, and paid access, Roblox takes a
              flat <strong>30% fee</strong> and you keep <strong>70%</strong> (rounded down).
            </p>
            <div style={{ overflowX: 'auto', margin: '18px 0 28px' }}>
              <table
                style={{
                  width: '100%',
                  borderCollapse: 'collapse',
                  fontSize: 14,
                  fontFamily: 'var(--mono)',
                }}
              >
                <thead>
                  <tr style={{ borderBottom: '2px solid var(--ink)', textAlign: 'left' }}>
                    <th style={{ padding: '10px 8px' }}>Robux Amount</th>
                    <th style={{ padding: '10px 8px' }}>You Keep (70%)</th>
                    <th style={{ padding: '10px 8px' }}>Price Needed for Exact Amount</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    [100, 70, 143],
                    [500, 350, 715],
                    [1000, 700, 1429],
                    [10000, 7000, 14286],
                    [30000, 21000, 42858],
                  ].map(([gross, net, needed]) => (
                    <tr key={gross} style={{ borderBottom: '1px solid var(--line)' }}>
                      <td style={{ padding: '10px 8px' }}>{gross.toLocaleString()} R$</td>
                      <td style={{ padding: '10px 8px' }}>{net.toLocaleString()} R$</td>
                      <td style={{ padding: '10px 8px' }}>{needed.toLocaleString()} R$</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <h2>Quick answers</h2>
            <div className="faq-list">
              <details className="faq-item">
                <summary>Is the Roblox tax 30% or 40%?</summary>
                <p>
                  On gamepasses, developer products, and private servers, Roblox keeps 30% and you
                  keep 70%. For avatar items (including classic 2D clothing since July 14, 2026),
                  creators earn a base 30% share on the Marketplace, and if the item is sold inside
                  another game, the game owner receives 40% while Roblox takes 30%.
                </p>
              </details>
              <details className="faq-item">
                <summary>How do I calculate the price needed to cover the 30% tax?</summary>
                <p>
                  Divide the Robux you want to receive by <strong>0.7</strong> and round up. For
                  example, to receive 1,000 Robux, list the pass for 1,429 Robux.
                </p>
              </details>
            </div>

            <div className="related-links">
              <Link className="tag tag-acid" href="/tools/gamepass-value-calculator">
                Gamepass value calculator →
              </Link>
              <Link className="tag" href="/tools/rebirth-payback-calculator">
                Rebirth payback calculator →
              </Link>
              <Link className="tag" href="/tools/egg-hatch-odds-calculator">
                Egg hatch odds calculator →
              </Link>
            </div>
          </div>
        </div>
      </section>

      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'WebApplication',
          name: 'Robux Tax Calculator',
          url: 'https://bloxdesignworld.com/tools/robux-tax-calculator',
          applicationCategory: 'UtilitiesApplication',
          operatingSystem: 'Any',
          offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
        }}
      />
    </main>
  );
}
