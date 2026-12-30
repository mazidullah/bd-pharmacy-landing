'use client';

import { useState } from 'react';
import type { Shot } from '@/lib/site';

export function ScreenshotGallery({ shots }: { shots: readonly Shot[] }) {
  const [active, setActive] = useState(0);
  const index = Math.min(active, shots.length - 1);
  const shot = shots[index];

  return (
    <div className="gallery">
      <div className="gallery-stage">
        <div className="shot-frame">
          <div className="shot-bar" aria-hidden="true">
            <span className="dot dot-red" />
            <span className="dot dot-amber" />
            <span className="dot dot-green" />
            <span className="shot-title">BD Pharmacy — {shot.title}</span>
          </div>
          <img
            key={shot.slug}
            className="shot-img"
            src={`/screenshots/${shot.slug}.png`}
            alt={`${shot.title} screen in BD Pharmacy`}
            width={1440}
            height={900}
          />
        </div>

        <div className="gallery-caption" aria-live="polite">
          <span className="gallery-index">
            {String(index + 1).padStart(2, '0')} / {String(shots.length).padStart(2, '0')}
          </span>
          <div>
            <h3>{shot.title}</h3>
            <p>{shot.blurb}</p>
          </div>
        </div>
      </div>

      <div className="thumbs" role="tablist" aria-label="App screens">
        {shots.map((item, i) => (
          <button
            key={item.slug}
            type="button"
            role="tab"
            aria-selected={i === index}
            className={i === index ? 'thumb is-active' : 'thumb'}
            onClick={() => setActive(i)}
            title={item.title}
          >
            <img
              src={`/screenshots/${item.slug}.png`}
              alt=""
              width={1440}
              height={900}
              loading="lazy"
            />
            <span>{item.title}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
