import Image from 'next/image';
import Link from 'next/link';
import { NewsletterSignup } from '@/components/NewsletterSignup';
import { SpawnMap } from '@/components/Schematics';
import { worlds } from '@/data/worlds';

export default function HomePage() {
  const featured = worlds[0];
  return (
    <main id="main">
      <section className="home-hero">
        <div className="hero-axis">BLOX DESIGN WORLD</div>
        <div className="hero-grid">
          <div className="hero-copy">
            <div className="hero-markline">ROBLOX SIMULATORS & TYCOONS</div>
            <h1 className="display">
              Games built to play.
              <br />
              Math that <span>checks out.</span>
            </h1>
            <p className="lead">
              Home base for Neon Racer Tycoon, Snow Removal Simulator, and the progression
              calculators we use to tune upgrades, drops, and rebirths.
            </p>
            <div className="button-row">
              <Link className="button-primary" href="/worlds">
                Browse games <span>→</span>
              </Link>
              <Link className="button-secondary" href="/tools">
                Open calculators
              </Link>
            </div>
          </div>
          <div className="hero-art">
            <Image
              src="/images/hero-world.png"
              alt="Illustrated floating islands with a factory and bridges"
              fill
              priority
              sizes="(max-width:700px) 100vw, 58vw"
            />
            <span className="hero-side-note">LIVE BUILDS & TUNING TOOLS</span>
          </div>
        </div>
        <div className="hero-coordinates">
          <span>NEON RACER TYCOON · SNOW REMOVAL SIMULATOR</span>
          <span>UPDATED AS PATCHES SHIP</span>
        </div>
      </section>

      <div className="strip-label">
        <span>PLAYABLE ROBLOX GAMES + FREE PROGRESSION CALCULATORS</span>
        <span>INDEPENDENT CREATOR SITE</span>
      </div>

      <section className="section-pad">
        <div className="wrap home-intro">
          <div className="intro-index">
            <span className="section-kicker">01 / ABOUT</span>
            <div className="intro-side">
              Builder: Alex
              <br />
              Simulators & Tycoons
            </div>
          </div>
          <div>
            <p className="lead">
              Most Roblox games live or die in the first two minutes. If a player can’t tell what
              to click, what to save for, or whether a rebirth is worth it, they bounce.
            </p>
            <p className="muted" style={{ maxWidth: 700 }}>
              This site tracks our live builds, patch notes, and the quick math we run before
              changing upgrade costs or drop rates.
            </p>
            <Link href="/studio" className="text-link">
              More about how we build <span>→</span>
            </Link>
          </div>
        </div>
      </section>

      <section className="section-pad section-dark">
        <div className="wrap">
          <div className="section-head">
            <div>
              <span className="section-kicker">02 / GAMES & CONCEPTS</span>
              <h2 className="title-lg">
                Live games and
                <br />
                active prototypes.
              </h2>
            </div>
            <p>
              Jump straight into the live Roblox links below, or poke through the prototype notes
              we’re still testing.
            </p>
          </div>
          <div className="featured-layout">
            <Link href={`/worlds/${featured.slug}`} className="feature-art">
              <Image
                src={featured.image}
                alt={`${featured.title} preview art`}
                fill
                sizes="(max-width:700px) 100vw, 55vw"
              />
              <span className="feature-caption">{featured.status.toUpperCase()}</span>
            </Link>
            <div className="feature-copy">
              <span className="eyebrow">FEATURED / {featured.category.toUpperCase()}</span>
              <h3 className="title-lg">{featured.title}</h3>
              <p className="lead" style={{ fontSize: 17, color: '#c4cfc6' }}>
                {featured.oneLiner}
              </p>
              <p className="muted">{featured.description}</p>
              <div className="feature-meta">
                <span>{featured.genre.toUpperCase()}</span>
                <span>{featured.minutes.toUpperCase()}</span>
              </div>
              <div className="button-row">
                {featured.playUrl ? (
                  <a
                    href={featured.playUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="button-primary"
                  >
                    Play on Roblox <span aria-hidden="true">↗</span>
                  </a>
                ) : null}
                <Link href={`/worlds/${featured.slug}`} className="text-link">
                  Game details <span>→</span>
                </Link>
              </div>
            </div>
          </div>
          <div className="world-index">
            {worlds.map((w, i) => (
              <Link className="world-row" href={`/worlds/${w.slug}`} key={w.slug}>
                <span className="row-num">0{i + 1}</span>
                <div>
                  <h3>{w.title}</h3>
                  <p>
                    {w.category.toUpperCase()} / {w.status.toUpperCase()}
                  </p>
                </div>
                <span className="row-arrow" aria-hidden="true">
                  ↗
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad">
        <div className="wrap">
          <div className="section-head">
            <div>
              <span className="section-kicker">03 / MAP FLOW</span>
              <h2 className="title-lg">First-minute layout matters.</h2>
            </div>
            <p>
              Players should be able to see spawn, the first action, and the cashout spot without
              reading a tutorial popup.
            </p>
          </div>
          <div style={{ background: '#e2dece', padding: '20px 18px', border: '1px solid var(--line)' }}>
            <SpawnMap />
          </div>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              gap: 20,
              marginTop: 13,
              font: '10px var(--mono)',
              color: '#65736d',
            }}
          >
            <span>SPAWN TO FIRST UPGRADE</span>
            <span>CHECKED ON MOBILE CAMERA</span>
          </div>
        </div>
      </section>

      <section className="section-pad section-dark">
        <div className="wrap tool-preview">
          <div>
            <span className="section-kicker">04 / CALCULATORS</span>
            <h2 className="title-lg">
              Test the math
              <br />
              before you ship.
            </h2>
            <p className="muted">
              Free browser calculators for rebirth payback, hatch odds, and gamepass value. Tweak
              the numbers and share the exact link with your team.
            </p>
            <Link href="/tools" className="button-primary">
              Open calculators <span>→</span>
            </Link>
          </div>
          <div>
            <div className="tool-equation">
              <span>REBIRTH PAYBACK EXAMPLE</span>
              <div>
                1,800 ÷ 12 / sec = <strong>150 sec</strong>
              </div>
              <div>
                Catch-up at 1.5× = <strong>250 sec</strong>
              </div>
              <span style={{ marginTop: 12 }}>SAMPLE NUMBERS — SWAP IN YOUR OWN</span>
            </div>
            <div style={{ marginTop: 12 }}>
              <Link
                href="/tools?tool=rebirth&income=12&cost=1800&multiplier=1.5"
                className="text-link"
                style={{ color: 'var(--paper)' }}
              >
                Load this example <span>→</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section-pad">
        <div className="wrap">
          <div className="section-head">
            <div>
              <span className="section-kicker">05 / DEVLOGS & GUIDES</span>
              <h2 className="title-lg">Notes from actual playtests.</h2>
            </div>
            <Link href="/guides" className="text-link">
              All guides <span>→</span>
            </Link>
          </div>
          <div className="note-lines">
            <Link href="/guides/rebirth-breakpoints">
              <time>NOTE 01</time>
              <strong>When is a rebirth actually worth pressing?</strong>
              <span>→</span>
            </Link>
            <Link href="/guides/dropper-sightlines">
              <time>NOTE 02</time>
              <strong>Why players ignore droppers they can’t see</strong>
              <span>→</span>
            </Link>
            <Link href="/guides/hatch-odds-without-handwaving">
              <time>NOTE 03</time>
              <strong>How to display egg odds and pity clearly</strong>
              <span>→</span>
            </Link>
          </div>
        </div>
      </section>

      <section className="newsletter-band">
        <div className="wrap newsletter-inner">
          <div>
            <span className="eyebrow">NEWSLETTER</span>
            <h2 className="title-lg">
              One short email
              <br />
              when things update.
            </h2>
            <p>New game patches, economy tuning tips, and whatever broke in playtesting.</p>
          </div>
          <NewsletterSignup />
        </div>
      </section>
    </main>
  );
}
