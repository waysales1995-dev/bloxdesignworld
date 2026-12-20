import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { worlds, getWorld } from '@/data/worlds';
import { pageMetadata } from '@/lib/seo';

export function generateStaticParams() {
  return worlds.map((w) => ({ slug: w.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const w = getWorld(slug);
  if (!w) return {};
  return pageMetadata(w.title, w.oneLiner, `/worlds/${w.slug}`);
}

export default async function WorldDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const w = getWorld(slug);
  if (!w) notFound();

  return (
    <main id="main">
      <section className="page-hero dossier-hero">
        <div className="wrap page-hero-inner">
          <div className="dossier-topline">
            <div className="breadcrumb" style={{ marginBottom: 0 }}>
              <Link href="/">HOME</Link> / <Link href="/worlds">GAMES</Link> / {w.title.toUpperCase()}
            </div>
            <span className="status-pill">
              <i /> {w.status}
            </span>
          </div>
          <div className="dossier-grid">
            <div className="dossier-copy">
              <span className="section-kicker">{w.category.toUpperCase()}</span>
              <h1 className="title-xl">{w.title}</h1>
              <p className="lead">{w.description}</p>
              <div className="button-row">
                <a
                  href={w.playUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="button-primary"
                >
                  Play on Roblox <span aria-hidden="true">↗</span>
                </a>
                <Link href="/worlds" className="button-secondary">
                  All games
                </Link>
              </div>
              <div className="spec-strip">
                <div className="spec">
                  <span>Genre</span>
                  <b>{w.genre}</b>
                </div>
                <div className="spec">
                  <span>Players</span>
                  <b>{w.players}</b>
                </div>
                <div className="spec">
                  <span>Status</span>
                  <b>{w.minutes}</b>
                </div>
              </div>
            </div>
            <div className="dossier-art">
              <Image src={w.image} alt={`${w.title} thumbnail`} fill sizes="(max-width:700px) 100vw, 45vw" />
            </div>
          </div>
        </div>
      </section>

      <section className="content-section">
        <div className="wrap dossier-columns">
          <aside className="side-note">
            <span className="eyebrow">HOW IT PLAYS</span>
            <p style={{ marginTop: 8 }}>{w.oneLiner}</p>
            <div className="tag-row" style={{ marginTop: 14 }}>
              {w.tags.map((tag) => (
                <span className="tag" key={tag}>
                  {tag}
                </span>
              ))}
            </div>
          </aside>

          <div>
            <span className="section-kicker">01 / CORE LOOP</span>
            <h2 className="title-lg">How the loop works.</h2>
            <div className="patch-list">
              {w.loop.map((step, i) => (
                <div className="patch-item" key={step}>
                  <time>STEP 0{i + 1}</time>
                  <div>
                    <strong>{step}</strong>
                  </div>
                </div>
              ))}
            </div>

            <div style={{ marginTop: 42 }}>
              <span className="section-kicker">02 / OVERVIEW</span>
              <h2 className="title-lg">At a glance.</h2>
              <div className="patch-list">
                {w.economy.map((item) => (
                  <div className="patch-item" key={item.label}>
                    <time>LIVE</time>
                    <div>
                      <strong>{item.label}</strong>
                      <p>{item.value}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div style={{ marginTop: 42 }}>
              <span className="section-kicker">03 / UPDATES</span>
              <h2 className="title-lg">Recent updates.</h2>
              <div className="patch-list">
                {w.patchLog.map((entry) => (
                  <div className="patch-item" key={entry.title}>
                    <time>{entry.date}</time>
                    <div>
                      <strong>{entry.title}</strong>
                      <p>{entry.body}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
