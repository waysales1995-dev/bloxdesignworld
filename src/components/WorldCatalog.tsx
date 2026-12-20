'use client';
import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useMemo, useState } from 'react';
import type { World, WorldCategory } from '@/data/worlds';
import { decodeFilterState, encodeFilterState } from '@/lib/url-state';

const filters: ['All', ...WorldCategory[]] = [
  'All',
  'Simulator',
  'Tycoon',
  'Prototype',
  'Archive',
];

export function WorldCatalog({ worlds }: { worlds: World[] }) {
  const [category, setCategory] = useState('All');
  const [query, setQuery] = useState('');

  useEffect(() => {
    const state = decodeFilterState(window.location.search);
    if (state) {
      if (state.category) setCategory(state.category);
      if (state.query) setQuery(state.query);
    }
  }, []);

  const shown = useMemo(
    () =>
      worlds.filter(
        (w) =>
          (category === 'All' || w.category === category) &&
          `${w.title} ${w.oneLiner} ${w.tags.join(' ')}`
            .toLowerCase()
            .includes(query.toLowerCase())
      ),
    [worlds, category, query]
  );

  function update(cat: string, q: string) {
    setCategory(cat);
    setQuery(q);
    const encoded = encodeFilterState({ category: cat, query: q });
    const url = `${window.location.pathname}${encoded ? `?${encoded}` : ''}`;
    window.history.replaceState(null, '', url);
  }

  return (
    <>
      <div className="catalog-top">
        <div className="filter-bar" role="group" aria-label="Filter worlds by type">
          {filters.map((f) => (
            <button
              key={f}
              type="button"
              className="filter-chip"
              aria-pressed={category === f}
              onClick={() => update(f, query)}
            >
              {f}
            </button>
          ))}
        </div>
        <div className="catalog-count" aria-live="polite">
          {shown.length} {shown.length === 1 ? 'world' : 'worlds'} in this slice
        </div>
      </div>
      <div className="field" style={{ maxWidth: 420, marginTop: 18 }}>
        <label htmlFor="world-search">Search by name or mechanic</label>
        <input
          id="world-search"
          type="search"
          value={query}
          onChange={(e) => update(category, e.target.value)}
          placeholder="e.g. rebirth, factory"
        />
      </div>
      <div className="world-catalog">
        {shown.length ? (
          shown.map((world, index) => (
            <article className="world-tile" key={world.slug}>
              <Link
                href={`/worlds/${world.slug}`}
                className="tile-art"
                aria-label={`Open dossier for ${world.title}`}
              >
                <Image
                  src={world.image}
                  alt={`${world.title} concept world illustration`}
                  fill
                  sizes="(max-width:700px) 100vw, 45vw"
                />
              </Link>
              <div className="tile-copy">
                <span className="eyebrow">
                  {String(index + 1).padStart(2, '0')} / {world.category}
                </span>
                <h2>
                  <Link href={`/worlds/${world.slug}`}>{world.title}</Link>
                </h2>
                <p>{world.oneLiner}</p>
                <span className="status-pill">
                  <i />
                  {world.status}
                </span>
                <div className="tile-stats">
                  <span>{world.genre}</span>
                  <span>{world.minutes}</span>
                </div>
                <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap', marginTop: 11 }}>
                  <Link className="text-link" href={`/worlds/${world.slug}`}>
                    Read build dossier <span>→</span>
                  </Link>
                  {world.playUrl ? (
                    <a
                      className="text-link"
                      href={world.playUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Play on Roblox <span>↗</span>
                    </a>
                  ) : null}
                </div>
              </div>
            </article>
          ))
        ) : (
          <div className="empty-state">
            <strong>No builds on that shelf yet.</strong>
            <p>Try a different category or a shorter search.</p>
            <button className="button-secondary" onClick={() => update('All', '')}>
              Show every world
            </button>
          </div>
        )}
      </div>
    </>
  );
}
