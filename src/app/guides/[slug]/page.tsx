import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { guides, getGuide } from '@/data/guides';
import { getWorld } from '@/data/worlds';
import { JsonLd, articleJsonLd, faqJsonLd, pageMetadata } from '@/lib/seo';

export function generateStaticParams() {
  return guides.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const g = getGuide(slug);
  if (!g) return {};
  return pageMetadata(g.title, g.deck, `/guides/${g.slug}`);
}

export default async function GuideArticle({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const g = getGuide(slug);
  if (!g) notFound();
  const next = guides[(guides.indexOf(g) + 1) % guides.length];

  return (
    <main id="main">
      <section className="page-hero">
        <div className="wrap page-hero-inner">
          <div className="breadcrumb">
            <Link href="/">HOME</Link> / <Link href="/guides">GUIDES</Link> / {g.number}
          </div>
          <span className="section-kicker">{g.category.toUpperCase()}</span>
          <h1 className="title-xl" style={{ maxWidth: 820 }}>
            {g.title}
          </h1>
          <p className="lead">{g.deck}</p>
          <div className="article-meta">
            <span>{g.readTime}</span>
            <span>·</span>
            <span>{g.date}</span>
          </div>
        </div>
      </section>
      <section className="content-section">
        <div className="wrap article-layout">
          <article className="article-body">
            <div style={{ position: 'relative', aspectRatio: '16/9', marginBottom: 32, background: '#132326' }}>
              <Image src={g.image} alt={`${g.title} diagram`} fill sizes="(max-width:700px) 100vw, 760px" style={{ objectFit: 'cover' }} />
            </div>
            {g.sections.map((s) => (
              <section key={s.heading} id={s.heading.toLowerCase().replace(/[^a-z0-9]+/g, '-')}>
                <h2>{s.heading}</h2>
                {s.paragraphs.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </section>
            ))}
            <div className="faq-list">
              <h2 style={{ marginTop: 32, marginBottom: 14 }}>Quick answers</h2>
              {g.faqs.map((faq) => (
                <details className="faq-item" key={faq.question}>
                  <summary>{faq.question}</summary>
                  <p>{faq.answer}</p>
                </details>
              ))}
            </div>
            <div className="callout" style={{ marginTop: 28 }}>
              <strong>Testing on a single laptop screen or phone?</strong> See the{' '}
              <Link href="/gear#portable-monitor" style={{ textDecoration: 'underline' }}>
                Studio desk &amp; mobile playtest gear
              </Link>{' '}
              we recommend for keeping UI, scripts, and test clients readable.
            </div>
            <div className="related-links">
              {g.relatedWorlds.map((wSlug) => {
                const w = getWorld(wSlug);
                if (!w) return null;
                return (
                  <Link className="tag" href={`/worlds/${w.slug}`} key={w.slug}>
                    Game: {w.title} ↗
                  </Link>
                );
              })}
              {g.relatedTools.map((t) => (
                <Link className="tag tag-acid" href={`/tools?tool=${t}`} key={t}>
                  Open {t} calculator →
                </Link>
              ))}
            </div>
            <div style={{ marginTop: 40, paddingTop: 22, borderTop: '1px solid var(--line)' }}>
              <span className="eyebrow">NEXT GUIDE</span>
              <h3 style={{ margin: '8px 0' }}>
                <Link href={`/guides/${next.slug}`}>{next.title} →</Link>
              </h3>
            </div>
          </article>
          <aside className="article-aside">
            <h2>On this page</h2>
            {g.sections.map((s) => (
              <a href={`#${s.heading.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`} key={s.heading}>
                {s.heading}
              </a>
            ))}
          </aside>
        </div>
      </section>
      <JsonLd
        data={articleJsonLd({
          title: g.title,
          description: g.deck,
          path: `/guides/${g.slug}`,
          date: g.date,
          image: g.image,
        })}
      />
      <JsonLd data={faqJsonLd(g.faqs)} />
    </main>
  );
}
