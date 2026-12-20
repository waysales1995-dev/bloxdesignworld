import type { Metadata } from 'next';
import Link from 'next/link';
import { pageMetadata, JsonLd, itemListJsonLd } from '@/lib/seo';

export const metadata: Metadata = pageMetadata(
  'Roblox Studio Desk Setup & Playtest Gear (2026)',
  'Practical hardware picks for building in Roblox Studio, running mobile playtests, and playing simulators and tycoons comfortably.',
  '/gear'
);

type GearItem = {
  id: string;
  category: string;
  name: string;
  keywordTag: string;
  whyItFits: string;
  whatToLookFor: string;
  amazonUrl: string;
};

const gearItems: GearItem[] = [
  {
    id: 'studio-mouse',
    category: 'BUILDING & CAMERA',
    name: 'Ergonomic Wireless Mouse (Programmable Side Buttons)',
    keywordTag: 'Best for Roblox Studio building',
    whyItFits:
      'Dragging parts, rotating models, and orbiting the Studio camera for hours beats up a cheap laptop trackpad. A comfortable wireless mouse with programmable side buttons lets you bind undo, duplicate, or playtest toggles right under your thumb.',
    whatToLookFor: 'Dual 2.4GHz + Bluetooth, crisp scroll wheel click (for panning), and a shape that fits a relaxed palm grip.',
    amazonUrl: 'https://www.amazon.com/s?k=ergonomic+wireless+mouse+programmable+buttons&tag=bloxdesignworld-20',
  },
  {
    id: 'portable-monitor',
    category: 'DUAL SCREEN WORKFLOW',
    name: '15.6" USB-C Portable Monitor',
    keywordTag: 'Second monitor for Roblox Studio scripting',
    whyItFits:
      'Trying to fit the Explorer, Properties panel, Output log, and 3D viewport on one laptop screen gets cramped fast. A slim USB-C monitor lets you keep Studio open on one display and your progression spreadsheets or playtest client on the other.',
    whatToLookFor: '1080p IPS panel, single-cable USB-C video + power support, and a folding kickstand cover.',
    amazonUrl: 'https://www.amazon.com/s?k=15.6+portable+usb+c+monitor+1080p+ips&tag=bloxdesignworld-20',
  },
  {
    id: 'mechanical-keyboard',
    category: 'SCRIPTING & HOTKEYS',
    name: 'Compact 75% Mechanical Keyboard',
    keywordTag: 'Keyboard for Roblox Studio scripting',
    whyItFits:
      'A 75% layout keeps your arrow keys and function row for Studio shortcuts while freeing up desk space on the right so your mouse never bumps the keyboard frame during big map layouts.',
    whatToLookFor: 'Hot-swappable tactile or linear switches, solid stabilizer typing feel, and wired/wireless flexibility.',
    amazonUrl: 'https://www.amazon.com/s?k=75+percent+mechanical+keyboard+wireless&tag=bloxdesignworld-20',
  },
  {
    id: 'tablet-kb-mouse',
    category: 'MOBILE PLAYTESTING',
    name: 'Bluetooth Keyboard & Mouse Combo for Tablets',
    keywordTag: 'Roblox keyboard and mouse setup for tablet',
    whyItFits:
      'If you test or play on an iPad or Android tablet, pairing a slim Bluetooth keyboard and mouse gives you real WASD movement and easier UI checking without packing a full laptop.',
    whatToLookFor: 'Multi-device Bluetooth switching, low-profile carry weight, and reliable reconnection after sleep.',
    amazonUrl: 'https://www.amazon.com/s?k=bluetooth+keyboard+and+mouse+combo+tablet&tag=bloxdesignworld-20',
  },
  {
    id: 'phone-controller-clip',
    category: 'MOBILE TESTING',
    name: 'Universal Phone Controller Mount & Stand',
    keywordTag: 'Phone stand for Roblox mobile playtesting',
    whyItFits:
      'We keep saying to check every spawn route and upgrade pad on a phone screen. A sturdy desk stand holds your test phone right beside your monitor so you can spot cramped UI buttons or blocked sightlines immediately.',
    whatToLookFor: 'Adjustable tilt angle, open bottom clearance for a charging cable, and rubberized grips.',
    amazonUrl: 'https://www.amazon.com/s?k=adjustable+aluminum+phone+desk+stand&tag=bloxdesignworld-20',
  },
  {
    id: 'playtest-headset',
    category: 'VOICE & AUDIO',
    name: 'Lightweight USB / 3.5mm Headset with Boom Mic',
    keywordTag: 'Budget headset for Discord playtests',
    whyItFits:
      'Clear voice chat makes co-op playtests way faster when you are watching someone else try your first-minute loop, and closed-back earcups help you balance sound effects and background music levels cleanly.',
    whatToLookFor: 'Flip-to-mute mic, breathable cloth earpads for longer build sessions, and lightweight clamping force.',
    amazonUrl: 'https://www.amazon.com/s?k=lightweight+gaming+headset+flip+to+mute+mic&tag=bloxdesignworld-20',
  },
];

export default function GearPage() {
  return (
    <main id="main">
      <section className="page-hero">
        <div className="wrap page-hero-inner">
          <div className="breadcrumb">
            <Link href="/">HOME</Link> / GEAR
          </div>
          <span className="section-kicker">STUDIO DESK & PLAYTEST SETUP</span>
          <h1 className="title-xl">
            Gear that actually helps
            <br />
            in Roblox Studio.
          </h1>
          <p className="lead">
            Practical hardware picks for building maps, scripting faster, and playtesting your
            games on both desktop and mobile without wasting money on flashy fluff.
          </p>
          <div className="tag-row" style={{ marginTop: 22 }}>
            <span className="tag tag-acid">Updated for 2026</span>
            <span className="tag">Studio & mobile playtest picks</span>
          </div>
        </div>
      </section>

      <section className="content-section">
        <div className="wrap">
          <div className="callout" style={{ marginTop: 0, marginBottom: 34 }}>
            <strong>Disclosure:</strong> This page contains paid Amazon links.{' '}
            <strong>As an Amazon Associate I earn from qualifying purchases.</strong> Prices and
            availability change frequently on Amazon, so always check the live listing before buying.{' '}
            <Link href="/disclosure" style={{ textDecoration: 'underline' }}>
              Read full disclosure
            </Link>
            .
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
              gap: 18,
            }}
          >
            {gearItems.map((item) => (
              <article
                key={item.id}
                id={item.id}
                style={{
                  border: '1px solid var(--line)',
                  background: 'var(--chalk)',
                  padding: 24,
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 10,
                }}
              >
                <span className="eyebrow">{item.category}</span>
                <h2 style={{ fontSize: 22, lineHeight: 1.15, margin: 0 }}>{item.name}</h2>
                <span className="tag" style={{ alignSelf: 'flex-start' }}>
                  {item.keywordTag}
                </span>
                <p style={{ fontSize: 14, color: '#425557', margin: '6px 0 0' }}>{item.whyItFits}</p>
                <p style={{ fontSize: 13, color: '#56645f', margin: 0 }}>
                  <strong>What to look for:</strong> {item.whatToLookFor}
                </p>
                <div style={{ marginTop: 'auto', paddingTop: 14 }}>
                  <a
                    href={item.amazonUrl}
                    target="_blank"
                    rel="nofollow sponsored noopener noreferrer"
                    className="button-primary"
                    style={{ width: '100%' }}
                  >
                    Check on Amazon (paid link) <span aria-hidden="true">↗</span>
                  </a>
                </div>
              </article>
            ))}
          </div>

          <div
            style={{
              marginTop: 48,
              paddingTop: 28,
              borderTop: '1px solid var(--line)',
              maxWidth: 760,
            }}
          >
            <h2 className="title-lg" style={{ fontSize: 28 }}>
              Why keep the setup simple?
            </h2>
            <p className="muted">
              You do not need an expensive rig to ship a fun simulator or tycoon. A comfortable
              mouse for camera control, a second screen for scripts and math, and a cheap stand to
              check mobile readability cover almost every real bottleneck. Pair the hardware with our{' '}
              <Link href="/tools" style={{ textDecoration: 'underline' }}>
                free progression calculators
              </Link>{' '}
              and{' '}
              <Link href="/guides" style={{ textDecoration: 'underline' }}>
                playtest guides
              </Link>{' '}
              before spending money on upgrades.
            </p>
          </div>
        </div>
      </section>

      <JsonLd
        data={itemListJsonLd(
          gearItems.map((item) => ({
            name: item.name,
            url: `/gear#${item.id}`,
          }))
        )}
      />
    </main>
  );
}
