import Link from 'next/link';

export default function NotFound() {
  return (
    <main id="main">
      <section className="page-hero" style={{ minHeight: '60vh', display: 'grid', alignItems: 'center' }}>
        <div className="wrap page-hero-inner">
          <span className="section-kicker">404</span>
          <h1 className="title-xl">Nothing here.</h1>
          <p className="lead">
            That page moved, got deleted, or the link has a typo. Head back to the games or the
            calculators below.
          </p>
          <div className="button-row">
            <Link href="/" className="button-primary">
              Back home <span>→</span>
            </Link>
            <Link href="/worlds" className="button-secondary">
              Browse games
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
