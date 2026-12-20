import type { Metadata } from 'next';
import Link from 'next/link';
import { Suspense } from 'react';
import { ToolsWorkbench } from '@/components/ToolsWorkbench';
import { ProgressionCurve } from '@/components/Schematics';

export const metadata: Metadata = {
  title: 'Progression calculators',
  description: 'Free browser calculators for rebirth payback, hatch odds, and gamepass value.',
  alternates: { canonical: '/tools' },
};

export default function ToolsPage() {
  return (
    <main id="main">
      <section className="page-hero">
        <div className="wrap page-hero-inner">
          <div className="breadcrumb">
            <Link href="/">HOME</Link> / CALCULATORS
          </div>
          <span className="section-kicker">CALCULATORS</span>
          <h1 className="title-xl">
            Test the math
            <br />
            before you ship.
          </h1>
          <p className="lead">
            Three fast browser calculators for rebirth payback, hatch odds, and gamepass value.
            Links keep your exact inputs so you can share setups with your team.
          </p>
        </div>
      </section>
      <section className="content-section">
        <div className="wrap">
          <Suspense fallback={<p className="muted">Loading calculators…</p>}>
            <ToolsWorkbench />
          </Suspense>
          <figure className="progression-sketch">
            <figcaption className="eyebrow">PACING SKETCH / EXAMPLE CURVE</figcaption>
            <div className="build-loop">
              <ProgressionCurve />
            </div>
            <p className="muted">
              A rough curve showing early upgrades, a mid-run choice, and a rebirth breakpoint.
            </p>
          </figure>
          <div className="callout" style={{ marginTop: 34 }}>
            <strong>First-pass math.</strong> These calculators skip walk time, server lag, and
            player habits, so treat the output as a starting point and verify in-game.
          </div>
          <p className="muted" style={{ marginTop: 18, fontSize: 14 }}>
            Tip: keep these calculators open beside Roblox Studio on a{' '}
            <Link href="/gear#portable-monitor" style={{ textDecoration: 'underline' }}>
              USB-C portable monitor
            </Link>{' '}
            or check our full{' '}
            <Link href="/gear" style={{ textDecoration: 'underline' }}>
              Studio setup &amp; playtest gear list
            </Link>
            .
          </p>
        </div>
      </section>
    </main>
  );
}
