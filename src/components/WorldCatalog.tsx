'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import type { World, WorldCategory } from '@/data/worlds';

const filters: ['All', ...WorldCategory[]] = ['All', 'Tycoon', 'Simulator'];

export function WorldCatalog({ worlds }: { worlds: World[] }) {
  const [active, setActive] = useState<'All' | WorldCategory>('All');
  const visible = active === 'All' ? worlds : worlds.filter((w) => w.category === active);

  return (
    <div>
      <div className="catalog-top">
        <div className="filter-bar" role="group" aria-label="Filter games by category">
          {filters.map((filter) => (
            <button
              key={filter}
              type="button"
              className="filter-chip"
              aria-pressed={active === filter}
              onClick={() => setActive(filter)}
            >
              {filter}
            </button>
          ))}
        </div>
        <span className="catalog-count">
          SHOWING {visible.length} OF {worlds.length}
        </span>
      </div>

      <div className="world-catalog">
        {visible.length === 0 ? (
          <div className="empty-state">No games match this filter yet.</div>
        ) : (
          visible.map((world) => (
            <article className="world-tile" key={world.slug}>
              <Link href={`/worlds/${world.slug}`} className="tile-art">
                <Image
                  src={world.image}
                  alt={`${world.title} thumbnail`}
                  fill
                  sizes="(max-width:700px) 100vw, 25vw"
                />
              </Link>
              <div className="tile-copy">
                <span className="eyebrow">
                  {world.category} / {world.status}
                </span>
                <h2>
                  <Link href={`/worlds/${world.slug}`}>{world.title}</Link>
                </h2>
                <p>{world.oneLiner}</p>
                <div className="tile-stats">
                  <span>{world.genre}</span>
                  <span>·</span>
                  <span>{world.minutes}</span>
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 14, alignItems: 'center', marginTop: 11 }}>
                  <a
                    href={world.playUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-link"
                    style={{ marginTop: 0 }}
                  >
                    Play on Roblox <span>↗</span>
                  </a>
                  <Link href={`/worlds/${world.slug}`} className="text-link" style={{ marginTop: 0 }}>
                    Details <span>→</span>
                  </Link>
                </div>
              </div>
            </article>
          ))
        )}
      </div>
    </div>
  );
}
