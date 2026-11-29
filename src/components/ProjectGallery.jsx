import { useState } from 'react';
import { CaretLeft } from '@phosphor-icons/react/dist/csr/CaretLeft';
import { CaretRight } from '@phosphor-icons/react/dist/csr/CaretRight';
import { Play } from '@phosphor-icons/react/dist/csr/Play';

// Media viewer for a project page: the trailer first, then the screenshots, with arrows and a thumbnail row.
// The YouTube player loads only after the visitor presses Play, so the page stays light.
export function ProjectGallery({ project }) {
  const items = project.gallery ?? [];
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  if (!items.length) return null;
  const current = items[index];
  const go = (next) => { setPlaying(false); setIndex((next + items.length) % items.length); };
  const onKeyDown = (event) => {
    if (event.key === 'ArrowRight') { event.preventDefault(); go(index + 1); }
    if (event.key === 'ArrowLeft') { event.preventDefault(); go(index - 1); }
  };
  const label = (item, i) => (item.youtubeId ? `Video: ${item.title}` : `Screenshot ${i}: ${item.title}`);
  return (
    <section className="media-viewer" aria-roledescription="carousel" aria-label={`${project.name} trailer and screenshots`} onKeyDown={onKeyDown}>
      <div className="media-stage">
        {current.youtubeId ? (playing ? (
          <iframe key={current.youtubeId} src={`https://www.youtube-nocookie.com/embed/${current.youtubeId}?autoplay=1&rel=0&playsinline=1`}
            title={`${project.name} ${current.title.toLowerCase()}`} allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowFullScreen />
        ) : (
          <button type="button" className="media-play" onClick={() => setPlaying(true)} aria-label={`Play ${current.title.toLowerCase()}`}>
            <img src={current.src} alt="" width="1280" height="720" fetchPriority="high" />
            <span className="media-play-badge" aria-hidden="true"><Play size={30} weight="fill" /></span>
          </button>
        )) : <img key={current.src} className="media-image" src={current.src} alt={current.alt} width="1600" height="900" />}
        <button type="button" className="media-nav prev" onClick={() => go(index - 1)} aria-label="Previous"><CaretLeft size={22} weight="bold" aria-hidden="true" /></button>
        <button type="button" className="media-nav next" onClick={() => go(index + 1)} aria-label="Next"><CaretRight size={22} weight="bold" aria-hidden="true" /></button>
      </div>
      <div className="media-thumbs" role="group" aria-label="Choose the trailer or a screenshot">
        {items.map((item, i) => (
          <button key={item.src} type="button" className="media-thumb" aria-current={i === index ? 'true' : undefined} aria-label={label(item, i)} onClick={() => go(i)}>
            <img src={item.src} alt="" width="160" height="90" loading="lazy" />
            {item.youtubeId && <span className="media-thumb-play" aria-hidden="true"><Play size={14} weight="fill" /></span>}
          </button>
        ))}
      </div>
      <div className="media-caption" aria-live="polite"><h2>{current.title}</h2><p>{current.text}</p><span className="media-counter">{index + 1} / {items.length}</span></div>
    </section>
  );
}
