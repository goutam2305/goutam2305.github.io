import { useState } from 'react';
import { Play } from '@phosphor-icons/react/dist/csr/Play';

// One video in a documentation chapter, in the same frame as the product page's viewer.
// Nothing shows until the video has a YouTube ID; the player loads only after the visitor presses Play.
export function GuideVideo({ video }) {
  const [playing, setPlaying] = useState(false);
  if (!video?.youtubeId) return null;
  return (
    <figure className="guide-video">
      <div className="media-stage">
        {playing ? (
          <iframe src={`https://www.youtube-nocookie.com/embed/${video.youtubeId}?autoplay=1&rel=0&playsinline=1`}
            title={video.title} allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowFullScreen />
        ) : (
          <button type="button" className="media-play" onClick={() => setPlaying(true)} aria-label={`Play ${video.title.toLowerCase()}`}>
            <img src={video.src} alt="" width="1280" height="720" loading="lazy" />
            <span className="media-play-badge" aria-hidden="true"><Play size={30} weight="fill" /></span>
          </button>
        )}
      </div>
      <figcaption><a href={`https://www.youtube.com/watch?v=${video.youtubeId}`}>{video.title}</a>. {video.text}</figcaption>
    </figure>
  );
}
