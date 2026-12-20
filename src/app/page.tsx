import Image from 'next/image';
import Link from 'next/link';
import { NewsletterSignup } from '@/components/NewsletterSignup';
import { worlds } from '@/data/worlds';

const quickHelpers = [
  {
    href: '/tools?tool=rebirth',
    kicker: 'REBIRTHS',
    title: 'Is it worth hitting rebirth?',
    body: 'Plug in your income, rebirth cost, and multiplier to see how fast you earn it all back.',
    cta: 'Check payback',
  },
  {
    href: '/tools?tool=hatch',
    kicker: 'EGG ODDS',
    title: 'How many hatches to get it?',
    body: 'See your real chance of pulling a rare pet before spending all your coins or gems.',
    cta: 'Calculate odds',
  },
  {
    href: '/tools?tool=gamepass',
    kicker: 'UPGRADES',
    title: 'Is a gamepass worth buying?',
    body: 'Compare the boost speed against how much time you actually play in a session.',
    cta: 'Compare value',
  },
];

export default function HomePage() {
  const featured = worlds[0];
  return (
    <main id="main">
      <section className="home-hero">
        <div className="hero-axis">BLOX DESIGN WORLD</div>
        <div className="hero-grid">
          <div className="hero-copy">
            <div className="hero-markline">ROBLOX GAMES &amp; PLAYER TOOLS</div>
            <h1 className="display">
              Play bigger.
              <br />
              Grind <span>smarter.</span>
            </h1>
            <p className="lead">
              Home base for Snow Removal Simulator, Neon Racer Tycoon, and free gameplay
              calculators to check rebirth timing, egg odds, and upgrades while you play.
            </p>
            <div className="button-row">
              <Link className="button-primary" href="/worlds">
                Play games <span>→</span>
              </Link>
              <Link className="button-secondary" href="/tools">
                Open calculators
              </Link>
            </div>
          </div>
          <div className="hero-art">
            <Image
              src={featured.image}
              alt={`${featured.title} thumbnail`}
              fill
              priority
              sizes="(max-width:700px) 100vw, 58vw"
            />
            <span className="hero-side-note">LIVE ON ROBLOX</span>
          </div>
        </div>
        <div className="hero-coordinates">
          <span>SNOW REMOVAL SIMULATOR · NEON RACER TYCOON</span>
          <span>MORE GAMES IN DEVELOPMENT</span>
        </div>
      </section>

      <div className="strip-label">
        <span>PLAYABLE ROBLOX GAMES + FREE GAMEPLAY CALCULATORS</span>
        <span>BUILT FOR PLAYERS</span>
      </div>

      <section className="section-pad">
        <div className="wrap home-intro">
          <div className="intro-index">
            <span className="section-kicker">01 / ABOUT</span>
            <div className="intro-side">
              Simulators &amp; Tycoons
              <br />
              Free Player Utilities
            </div>
          </div>
          <div>
            <p className="lead">
              Whether you’re clearing snow, upgrading your garage, or figuring out if a rebirth is
              actually worth pressing, everything here is built to make your run more fun.
            </p>
            <p className="muted" style={{ maxWidth: 700 }}>
              Jump straight into our live Roblox games below, or use the free calculators and guides
              to plan your next upgrade before you spend your coins.
            </p>
            <Link href="/worlds" className="text-link">
              See all live games <span>→</span>
            </Link>
          </div>
        </div>
      </section>

      <section className="section-pad section-dark">
        <div className="wrap">
          <div className="section-head">
            <div>
              <span className="section-kicker">02 / LIVE GAMES</span>
              <h2 className="title-lg">
                Ready to play
                <br />
                on Roblox.
              </h2>
            </div>
            <p>
              Jump right into Snow Removal Simulator or Neon Racer Tycoon—many more games are
              currently being developed.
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
                <a
                  href={featured.playUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="button-primary"
                >
                  Play on Roblox <span aria-hidden="true">↗</span>
                </a>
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
              <span className="section-kicker">03 / QUICK TOOLS</span>
              <h2 className="title-lg">Quick gameplay helpers.</h2>
            </div>
            <p>
              Not sure when to hit rebirth or what your real odds are on an egg? Pick a tool below
              and get the answer in seconds.
            </p>
          </div>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
              gap: 16,
            }}
          >
            {quickHelpers.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                style={{
                  background: 'var(--chalk)',
                  border: '1px solid var(--line)',
                  padding: '22px 20px',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 10,
                }}
              >
                <span className="eyebrow">{item.kicker}</span>
                <h3 style={{ margin: 0, fontSize: 21, lineHeight: 1.15 }}>{item.title}</h3>
                <p style={{ margin: 0, fontSize: 14, color: '#526260' }}>{item.body}</p>
                <span
                  className="text-link"
                  style={{ marginTop: 'auto', paddingTop: 10, alignSelf: 'flex-start' }}
                >
                  {item.cta} <span>→</span>
                </span>
              </Link>
            ))}
          </div>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              gap: 20,
              marginTop: 14,
              font: '10px var(--mono)',
              color: '#65736d',
            }}
          >
            <span>NO SIGN-UP REQUIRED</span>
            <span>WORKS ON PHONE &amp; DESKTOP</span>
          </div>
        </div>
      </section>

      <section className="section-pad section-dark">
        <div className="wrap tool-preview">
          <div>
            <span className="section-kicker">04 / CALCULATORS</span>
            <h2 className="title-lg">
              Plan your next
              <br />
              upgrade fast.
            </h2>
            <p className="muted">
              Free calculators for rebirth payback, egg hatch odds, and gamepass value. Tweak the
              numbers right in your browser while you play.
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
              <span style={{ marginTop: 12 }}>SAMPLE NUMBERS — PLUG IN YOUR OWN</span>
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
              <span className="section-kicker">05 / GUIDES</span>
              <h2 className="title-lg">Tips for faster progress.</h2>
            </div>
            <Link href="/guides" className="text-link">
              All guides <span>→</span>
            </Link>
          </div>
          <div className="note-lines">
            <Link href="/guides/rebirth-breakpoints">
              <time>GUIDE 01</time>
              <strong>When is a rebirth actually worth pressing?</strong>
              <span>→</span>
            </Link>
            <Link href="/guides/dropper-sightlines">
              <time>GUIDE 02</time>
              <strong>Why players ignore droppers they can’t see</strong>
              <span>→</span>
            </Link>
            <Link href="/guides/hatch-odds-without-handwaving">
              <time>GUIDE 03</time>
              <strong>How egg odds and pity counters really work</strong>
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
              Get notified when
              <br />
              new games drop.
            </h2>
            <p>Major game updates, new zones, and fresh calculators—no spam.</p>
          </div>
          <NewsletterSignup />
        </div>
      </section>
    </main>
  );
}
