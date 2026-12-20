import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { worlds, getWorld } from '@/data/worlds';
import { EconomyLoop } from '@/components/Schematics';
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
  return w ? pageMetadata(`${w.title} — build dossier`, w.oneLiner, `/worlds/${w.slug}`) : {};
}

export default async function WorldDossier({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const w = getWorld(slug);
  if (!w) notFound();

  return (
    <main id="main">
      <section className="dossier-hero">
        <div className="wrap">
          <div className="dossier-topline">
            <div className="breadcrumb">
              <Link href="/worlds">WORLD INDEX</Link> / {w.category.toUpperCase()} / FILE{' '}
              {w.slug.toUpperCase()}
            </div>
            <span className="status-pill">
              <i />
              {w.status}
            </span>
          </div>
          <div className="dossier-grid">
            <div className="dossier-copy">
              <span className="section-kicker">{w.category.toUpperCase()} / BUILD DOSSIER</span>
              <h1 className="title-xl">{w.title}</h1>
              <p className="lead">{w.oneLiner}</p>
              <p className="muted">{w.description}</p>
              {w.playUrl ? (
                <div className="button-row">
                  <a
                    href={w.playUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="button-primary"
                  >
                    Play on Roblox <span aria-hidden="true">↗</span>
                  </a>
                </div>
              ) : null}
              <div className="tag-row" style={{ marginTop: 18 }}>
                {w.tags.map((t) => (
                  <span className="tag" key={t}>
                    {t}
                  </span>
                ))}
              </div>
              <div className="spec-strip">
                {[
                  { v: w.players, l: 'PLAYER TARGET' },
                  { v: w.genre, l: 'WORLD TYPE' },
                  { v: w.minutes, l: 'LOOP TARGET' },
                ].map((s) => (
                  <div className="spec" key={s.l}>
                    <span>{s.l}</span>
                    <b>{s.v}</b>
                  </div>
                ))}
              </div>
            </div>
            <div className="dossier-art">
              <Image
                src={w.image}
                alt={`Original ${w.title} concept-art illustration`}
                fill
                sizes="(max-width:700px) 100vw, 48vw"
                priority
              />
            </div>
          </div>
        </div>
      </section>
      <section className="content-section">
        <div className="wrap dossier-columns">
          <aside className="side-note">
            <span className="eyebrow">BUILD STATUS</span>
            {w.playUrl ? (
              <>
                <p>This experience is live on Roblox. Use the Play button above to launch it.</p>
                <p>Economy notes below can be updated as balance patches roll out.</p>
              </>
            ) : (
              <>
                <p>
                  This is a draft concept dossier. No live Roblox place or verified gameplay
                  metrics are connected yet.
                </p>
                <p>Numbers below are working examples to replace after an in-game test.</p>
              </>
            )}
            <Link href="/studio#contact" className="text-link">
              Send a build note <span>→</span>
            </Link>
          </aside>
          <div>
            <span className="section-kicker">01 / LOOP SHAPE</span>
            <h2 className="title-lg">What the player does next.</h2>
            <div className="build-loop">
              <EconomyLoop />
            </div>
            <p className="muted">
              The exact machine names and route are concept notes. The useful test is whether a new
              player can point to the next step without a prompt.
            </p>
            <span className="section-kicker" style={{ marginTop: 42 }}>
              02 / SAMPLE ECONOMY
            </span>
            <h2 className="title-lg">Numbers to challenge.</h2>
            <div className="patch-list">
              {w.economy.map((item) => (
                <div className="patch-item" key={item.label}>
                  <time>{w.playUrl ? 'LIVE' : 'EXAMPLE'}</time>
                  <div>
                    <strong>{item.label}</strong>
                    <p>{item.value}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="callout">
              <strong>Balance note:</strong> Keep the first meaningful upgrade on the route players
              can already see. Re-check these values against a fresh-account playtest before
              shipping.
            </div>
            <span className="section-kicker" style={{ marginTop: 42 }}>
              03 / CRAFT NOTES
            </span>
            <h2 className="title-lg">Things to test next.</h2>
            <ul>
              {w.notes.map((note) => (
                <li key={note} style={{ marginBottom: 9 }}>
                  {note}
                </li>
              ))}
            </ul>
            <span className="section-kicker" style={{ marginTop: 42 }}>
              04 / PATCH SCRAPS
            </span>
            <div className="patch-list">
              {w.patchLog.map((p) => (
                <div className="patch-item" key={p.date}>
                  <time>{p.date}</time>
                  <div>
                    <strong>{p.title}</strong>
                    <p>{p.body}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="related-links">
              <Link href="/tools?tool=rebirth" className="button-secondary">
                Check a progression breakpoint →
              </Link>
              <Link href="/guides" className="text-link">
                Related field notes <span>→</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
