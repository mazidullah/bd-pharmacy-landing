'use client';

import { useCallback, useState, type KeyboardEvent } from 'react';
import { ChevronLeftIcon, ChevronRightIcon } from './icons';
import { screenshotSrc, type ShotSlug } from '@/lib/site';

export type GalleryShot = {
  slug: ShotSlug;
  title: string;
  blurb: string;
};

type GalleryLabels = {
  regionAria: string;
  prevLabel: string;
  nextLabel: string;
  tabsAria: string;
  barPrefix: string;
  altTemplate: string;
};

export function ScreenshotGallery({ shots, labels }: { shots: readonly GalleryShot[]; labels: GalleryLabels }) {
  const count = shots.length;
  const [active, setActive] = useState(0);
  const index = ((active % count) + count) % count;
  const shot = shots[index];

  // Wraps around, so the arrows keep cycling through every screenshot in both directions.
  const step = useCallback(
    (delta: number) => {
      setActive((current) => (((current + delta) % count) + count) % count);
    },
    [count],
  );

  // Arrow keys flip the picture while focus is anywhere inside the gallery (arrows, thumbnails).
  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      step(1);
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      step(-1);
    }
  };

  return (
    <div className="gallery" onKeyDown={onKeyDown}>
      <div className="gallery-stage">
        <div className="gallery-viewport" role="group" aria-roledescription="carousel" aria-label={labels.regionAria}>
          <div className="shot-frame">
            <div className="shot-bar" aria-hidden="true">
              <span className="dot dot-red" />
              <span className="dot dot-amber" />
              <span className="dot dot-green" />
              <span className="shot-title">
                {labels.barPrefix}
                {shot.title}
              </span>
            </div>
            <img
              key={shot.slug}
              className="shot-img"
              src={screenshotSrc(shot.slug)}
              alt={labels.altTemplate.replace('{title}', shot.title)}
              width={1440}
              height={900}
            />
          </div>

          <button
            type="button"
            className="gallery-nav gallery-nav-prev"
            onClick={() => step(-1)}
            aria-label={labels.prevLabel}
            title={labels.prevLabel}
          >
            <ChevronLeftIcon />
          </button>
          <button
            type="button"
            className="gallery-nav gallery-nav-next"
            onClick={() => step(1)}
            aria-label={labels.nextLabel}
            title={labels.nextLabel}
          >
            <ChevronRightIcon />
          </button>
        </div>

        <div className="gallery-caption" aria-live="polite">
          <span className="gallery-index">
            {String(index + 1).padStart(2, '0')} / {String(count).padStart(2, '0')}
          </span>
          <div>
            <h3>{shot.title}</h3>
            <p>{shot.blurb}</p>
          </div>
        </div>
      </div>

      <div className="thumbs" role="tablist" aria-label={labels.tabsAria}>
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
            <img src={screenshotSrc(item.slug)} alt="" width={1440} height={900} loading="lazy" />
            <span>{item.title}</span>
          </button>
        ))}
      </div>
    </div>
  );
}