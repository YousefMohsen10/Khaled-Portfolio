import { useEffect, useRef, useState } from 'react';

function scrollTo(id) {
  const el = document.getElementById(id);
  if (!el) return;
  window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 80, behavior: 'smooth' });
}

// Map each reel number to its Cloudinary URL (or null to fall back to local file)
const cloudinaryUrls = {
  1: 'https://res.cloudinary.com/ekeg3vhw/video/upload/v1798376581/2026_12_06_22_20_IMG_9339.mp4',
  2: 'https://res.cloudinary.com/ekeg3vhw/video/upload/v1798376655/2026_11_26_01_31_IMG_8142.mp4',
  3: 'https://res.cloudinary.com/ekeg3vhw/video/upload/v1798376657/2026_11_29_23_02_IMG_8350.mp4',
  4: 'https://res.cloudinary.com/ekeg3vhw/video/upload/v1798376681/2026_11_26_01_44_IMG_8143.mp4',
  5: 'https://res.cloudinary.com/ekeg3vhw/video/upload/v1795269457/reel_1__compressed.mp4',
  6: 'https://res.cloudinary.com/ekeg3vhw/video/upload/v1795269594/reel_3__compressed.mp4',
  7: 'https://res.cloudinary.com/ekeg3vhw/video/upload/v1795269527/reel_4__compressed.mp4',
  8: 'https://res.cloudinary.com/ekeg3vhw/video/upload/v1795269691/reel_5__compressed.mp4',
  9: 'https://res.cloudinary.com/ekeg3vhw/video/upload/v1795269721/reel_6__compressed.mp4',
  10: 'https://res.cloudinary.com/ekeg3vhw/video/upload/v1795269703/reel_7__compressed.mp4',
  11: 'https://res.cloudinary.com/ekeg3vhw/video/upload/v1795269829/reel_8__compressed.mp4',
  12: 'https://res.cloudinary.com/ekeg3vhw/video/upload/v1795269846/reel_9__compressed.mp4',
  13: 'https://res.cloudinary.com/ekeg3vhw/video/upload/v1795269873/reel_10__compressed.mp4',
  14: 'https://res.cloudinary.com/ekeg3vhw/video/upload/v1795269946/reel_11__compressed.mp4',
  15: 'https://res.cloudinary.com/ekeg3vhw/video/upload/v1795269960/reel_12__compressed.mp4',
  16: 'https://res.cloudinary.com/ekeg3vhw/video/upload/v1795270365/reel_16__compressed.mp4',
  17: 'https://res.cloudinary.com/ekeg3vhw/video/upload/v1795270383/reel_19__compressed.mp4',
  18: 'https://res.cloudinary.com/ekeg3vhw/video/upload/v1795270611/reel_25__compressed.mp4',
  19: 'https://res.cloudinary.com/ekeg3vhw/video/upload/v1795270665/reel_29__compressed.mp4',
};

function getVideoSrc(num) {
  return cloudinaryUrls[num] ?? `/videos/reel (${num}).MOV`;
}

function getHlsSrc(num) {
  return getVideoSrc(num)
    .replace('/video/upload/', '/video/upload/sp_auto/')
    .replace(/\.(mp4|mov)$/i, '.m3u8');
}

function getPosterSrc(num) {
  return getVideoSrc(num)
    .replace('/video/upload/', '/video/upload/so_0,w_480,q_auto/')
    .replace(/\.(mp4|mov)$/i, '.jpg');
}

const reels = Object.keys(cloudinaryUrls).map((key, index) => {
  const num = Number(key);
  return {
    id: `r${num}`,
    num,
    phClass: `reel-ph-${num}`,
    delay: index * 150,
  };
});

export default function Reels() {
  const [activeReel, setActiveReel] = useState(null);
  const playerRef = useRef(null);

  useEffect(() => {
    if (!activeReel) return undefined;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') setActiveReel(null);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [activeReel]);

  useEffect(() => {
    const video = playerRef.current;
    if (!activeReel || !video) return undefined;

    const hlsSrc = getHlsSrc(activeReel.num);
    const mp4Src = getVideoSrc(activeReel.num);
    let hls;
    let cancelled = false;
    let usingMp4Fallback = false;

    const play = () => video.play().catch(() => { });
    const useMp4Fallback = () => {
      if (usingMp4Fallback || cancelled) return;
      usingMp4Fallback = true;
      hls?.destroy();
      hls = undefined;
      video.src = mp4Src;
      video.load();
      play();
    };

    if (video.canPlayType('application/vnd.apple.mpegurl')) {
      video.src = hlsSrc;
      video.addEventListener('error', useMp4Fallback);
      play();
    } else {
      import('hls.js').then(({ default: Hls }) => {
        if (cancelled) return;
        if (!Hls.isSupported()) {
          useMp4Fallback();
          return;
        }
        hls = new Hls({
          startLevel: -1,
          capLevelToPlayerSize: true,
          maxBufferLength: 20,
        });
        hls.on(Hls.Events.ERROR, (_event, data) => {
          if (data.fatal) useMp4Fallback();
        });
        hls.loadSource(hlsSrc);
        hls.attachMedia(video);
        hls.on(Hls.Events.MANIFEST_PARSED, play);
      }).catch(useMp4Fallback);
    }

    return () => {
      cancelled = true;
      video.removeEventListener('error', useMp4Fallback);
      hls?.destroy();
      video.pause();
      video.removeAttribute('src');
      video.load();
    };
  }, [activeReel]);

  const openReel = (reel) => setActiveReel(reel);

  return (
    <section className="section reels-section" id="reels">
      <div className="container">

        <div className="section-header">
          <p className="section-eyebrow center">Motion Work</p>
          <h2 className="section-title">Cinematic <em>Reels</em></h2>
          <p className="section-desc">
            Vertical cinematic stories crafted for the scroll-first generation.<br />
            Every frame, intentional.
          </p>
        </div>

        <div className="reels-grid">
          {reels.map(({ id, num, phClass, tag }) => (
            <article key={id} className="reel-item">
              <div className="reel-frame">
                <video
                  className={`reel-placeholder ${phClass}`}
                  poster={getPosterSrc(num)}
                  playsInline
                  preload="none"
                  aria-label={`Reel ${num}`}
                />
                <button
                  className="reel-play-btn"
                  aria-label={`Open reel ${num}`}
                  onClick={() => openReel({ id, num })}
                />
                <div className="reel-info">
                  {tag && <span className="reel-tag">{tag}</span>}
                </div>
              </div>
            </article>
          ))}
        </div>

        {activeReel && (
          <div className="reel-modal" role="dialog" aria-modal="true" aria-label={`Reel ${activeReel.num}`} onClick={() => setActiveReel(null)}>
            <button className="reel-modal-close" aria-label="Close video" onClick={() => setActiveReel(null)}>×</button>
            <div className="reel-modal-content" onClick={(event) => event.stopPropagation()}>
              <video
                key={activeReel.id}
                ref={playerRef}
                className="reel-modal-video"
                poster={getPosterSrc(activeReel.num)}
                controls
                playsInline
                preload="metadata"
              />
            </div>
          </div>
        )}

        <div className="section-cta">
          <button className="btn btn--outline" onClick={() => scrollTo('contact')}>Commission a Reel</button>
        </div>

      </div>
    </section>
  );
}
