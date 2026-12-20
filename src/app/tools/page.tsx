import type { Metadata } from 'next';
import Link from 'next/link';
import { pageMetadata } from '@/lib/seo';

export const metadata: Metadata = pageMetadata(
  'Free Roblox Calculators (2026) — Rebirth, Hatch Odds, Gamepass & Tax',
  'Fast, free browser calculators for Roblox players and creators: rebirth payback timer, egg hatch odds, gamepass value, and 30% Robux tax calculator.',
  '/tools'
);

const tools = [
  {
    href: '/tools/robux-tax-calculator',
    kicker: 'FEES & TAX',
    title: 'Robux Tax Calculator',
    body: 'Check how much Robux you keep after the 30% fee on gamepasses and dev products, or calculate the exact price to list to cover tax.',
    cta: 'Open tax calculator',
  },
  {
    href: '/tools/rebirth-payback-calculator',
    kicker: 'SIMULATOR TIMING',
    title: 'Rebirth Payback Calculator',
    body: 'Plug in your income per second, rebirth cost, and multiplier to see your exact break-even time before hitting reset.',
    cta: 'Check rebirth timing',
  },
  {
    href: '/tools/egg-hatch-odds-calculator',
    kicker: 'RNG & DROPS',
    title: 'Egg Hatch Odds Calculator',
    body: 'Find your real percentage chance of pulling a rare pet before spending all your coins or gems on an egg.',
    cta: 'Calculate hatch odds',
  },
  {
    href: '/tools/gamepass-value-calculator',
    kicker: 'ROBUX VALUE',
    title: 'Gamepass Value Calculator',
    body: 'Compare a gamepass Robux cost against the actual hours of grinding it saves so you only buy passes that are worth it.',
    cta: 'Compare pass value',
  },
];

export default function ToolsPage() {
  return (
    <main id="main">
      <section className="page-hero">
        <div className="wrap page-hero-inner">
          <div className="breadcrumb">
            <Link href="/">HOME</Link> / CALCULATORS
          </div>
          <span className="section-kicker">FREE PLAYER &amp; CREATOR TOOLS</span>
          <h1 className="title-xl">
            Free Roblox
            <br />
            calculators.
          </h1>
          <p className="lead">
            Pick a tool below to check 30% Robux tax, rebirth break-even time, egg hatch odds, or
            gamepass value right in your browser.
          </p>
        </div>
      </section>

      <section className="content-section">
        <div className="wrap">
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))',
              gap: 18,
            }}
          >
            {tools.map((tool) => (
              <Link
                key={tool.href}
                href={tool.href}
                style={{
                  border: '1px solid var(--line)',
                  background: 'var(--chalk)',
                  padding: 24,
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 10,
                }}
              >
                <span className="eyebrow">{tool.kicker}</span>
                <h2 style={{ fontSize: 23, lineHeight: 1.15, margin: 0 }}>{tool.title}</h2>
                <p style={{ fontSize: 14, color: '#425557', margin: '4px 0 0' }}>{tool.body}</p>
                <span
                  className="text-link"
                  style={{ marginTop: 'auto', paddingTop: 12, alignSelf: 'flex-start' }}
                >
                  {tool.cta} <span>→</span>
                </span>
              </Link>
            ))}
          </div>

          <div className="callout" style={{ marginTop: 34 }}>
            <strong>Tip for builders:</strong> Keep these calculators open beside Roblox Studio on a{' '}
            <Link href="/gear#portable-monitor" style={{ textDecoration: 'underline' }}>
              USB-C portable monitor
            </Link>{' '}
            or browse our full{' '}
            <Link href="/gear" style={{ textDecoration: 'underline' }}>
              Studio setup &amp; playtest gear list
            </Link>
            .
          </div>
        </div>
      </section>
    </main>
  );
}
