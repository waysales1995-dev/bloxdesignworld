import type { Metadata } from 'next';
import Link from 'next/link';
import { pageMetadata } from '@/lib/seo';

export const metadata: Metadata = pageMetadata(
  'Affiliate Disclosure',
  'How Blox Design World uses Amazon Associates links and other affiliate partnerships.',
  '/disclosure'
);

export default function DisclosurePage() {
  return (
    <main id="main">
      <section className="page-hero">
        <div className="wrap page-hero-inner">
          <div className="breadcrumb">
            <Link href="/">HOME</Link> / DISCLOSURE
          </div>
          <span className="section-kicker">TRANSPARENCY</span>
          <h1 className="title-xl">Affiliate disclosure.</h1>
          <p className="lead">
            Blox Design World participates in affiliate programs to help cover hosting and
            development costs while keeping our calculators and guides free.
          </p>
        </div>
      </section>
      <section className="content-section">
        <div className="wrap article-body" style={{ maxWidth: 760 }}>
          <h2>Amazon Associates</h2>
          <p>
            <strong>As an Amazon Associate I earn from qualifying purchases.</strong> When you click
            a link marked as a paid link or affiliate link to Amazon and buy something, we may earn
            a small commission at no extra cost to you.
          </p>
          <h2>No fake endorsements</h2>
          <p>
            We only link gear and tools that actually fit Roblox Studio work, playtesting, or
            gaming setups. Prices and availability on Amazon change frequently, so always check the
            current listing on Amazon before buying.
          </p>
          <h2>Questions</h2>
          <p>
            If you have a question about a link or partnership, email{' '}
            <a href="mailto:partners@bloxdesignworld.com" style={{ textDecoration: 'underline' }}>
              partners@bloxdesignworld.com
            </a>
            .
          </p>
        </div>
      </section>
    </main>
  );
}
