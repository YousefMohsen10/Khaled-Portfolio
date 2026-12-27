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
    phClass: `reel-ph-${(index % 4) + 1}`,
    delay: index * 150,
  };
});

export default function Reels() {
  const [activeIndex, setActiveIndex] = useState(null);
  const [isBuffering, setIsBuffering] = useState(false);
  const [isMutedAutoplay, setIsMutedAutoplay] = useState(false);
  const [needsManualPlay, setNeedsManualPlay] = useState(false);
  const [hasError, setHasError] = useState(false);
  const [retryNonce, setRetryNonce] = useState(0);

  const playerRef = useRef(null);
  const hlsPromiseRef = useRef(null);

  const activeReel = activeIndex !== null ? reels[activeIndex] : null;

  // Preload hls.js in the background when native HLS isn't supported
  useEffect(() => {
    const probe = document.createElement('video');
    if (!probe.canPlayType('application/vnd.apple.mpegurl')) {
      hlsPromiseRef.current = import('hls.js').catch(() => null);
    }
  }, []);

  // Lock body scroll and handle keyboard navigation while modal is open
  useEffect(() => {
    if (activeIndex === null) return undefined;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') setActiveIndex(null);
      else if (event.key === 'ArrowRight') setActiveIndex((i) => (i + 1) % reels.length);
      else if (event.key === 'ArrowLeft') setActiveIndex((i) => (i - 1 + reels.length) % reels.length);
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [activeIndex]);

  // Attach HLS stream with MP4 fallback and mobile-safe autoplay fallback
  useEffect(() => {
    const video = playerRef.current;
    if (!activeReel || !video) return undefined;

    const hlsSrc = getHlsSrc(activeReel.num);
    const mp4Src = getVideoSrc(activeReel.num);
    let hls;
    let cancelled = false;
    let usingMp4Fallback = false;
    let recoveredMedia = false;

    setIsBuffering(true);
    setIsMutedAutoplay(false);
    setNeedsManualPlay(false);
    setHasError(false);

    const tryPlay = async () => {
      if (cancelled) return;
      try {
        video.muted = false;
        await video.play();
        if (!cancelled) {
          setIsMutedAutoplay(false);
          setNeedsManualPlay(false);
        }
      } catch {
        if (cancelled) return;
        // Mobile browsers often block unmuted play() after async stream loading;
        // fall back to muted autoplay so the video starts immediately.
        try {
          video.muted = true;
          await video.play();
          if (!cancelled) {
            setIsMutedAutoplay(true);
            setNeedsManualPlay(false);
          }
        } catch {
          // Strictest policies (e.g., iOS Low Power Mode) require a direct tap
          if (!cancelled) {
            video.muted = false;
            setIsBuffering(false);
            setNeedsManualPlay(true);
          }
        }
      }
    };

    const useMp4Fallback = () => {
      if (usingMp4Fallback || cancelled) return;
      usingMp4Fallback = true;
      hls?.destroy();
      hls = undefined;
      video.src = mp4Src;
      video.load();
      tryPlay();
    };

    const onVideoError = () => {
      if (cancelled) return;
      if (!usingMp4Fallback) {
        useMp4Fallback();
      } else {
        setIsBuffering(false);
        setHasError(true);
      }
    };

    video.addEventListener('error', onVideoError);

    if (video.canPlayType('application/vnd.apple.mpegurl')) {
      video.src = hlsSrc;
      video.load();
      tryPlay();
    } else {
      const loader = hlsPromiseRef.current ?? import('hls.js');
      loader
        .then((mod) => {
          const Hls = mod?.default;
          if (cancelled) return;
          if (!Hls || !Hls.isSupported()) {
            useMp4Fallback();
            return;
          }
          hls = new Hls({
            startLevel: -1,
            capLevelToPlayerSize: true,
            maxBufferLength: 20,
          });
          hls.on(Hls.Events.ERROR, (_event, data) => {
            if (!data.fatal) return;
            if (data.type === Hls.ErrorTypes.MEDIA_ERROR && !recoveredMedia) {
              recoveredMedia = true;
              hls.recoverMediaError();
              return;
            }
            useMp4Fallback();
          });
          hls.loadSource(hlsSrc);
          hls.attachMedia(video);
          hls.on(Hls.Events.MANIFEST_PARSED, tryPlay);
        })
        .catch(useMp4Fallback);
    }

    return () => {
      cancelled = true;
      video.removeEventListener('error', onVideoError);
      hls?.destroy();
      video.pause();
      video.removeAttribute('src');
      video.load();
    };
  }, [activeReel, retryNonce]);

  const handleUnmute = () => {
    const video = playerRef.current;
    if (!video) return;
    video.muted = false;
    video.play().catch(() => {});
    setIsMutedAutoplay(false);
  };

  const handleManualPlay = () => {
    const video = playerRef.current;
    if (!video) return;
    video.muted = false;
    setNeedsManualPlay(false);
    setIsBuffering(true);
    video.play().catch(() => {
      setIsBuffering(false);
      setNeedsManualPlay(true);
    });
  };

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
          {reels.map(({ id, num, phClass, tag }, index) => (
            <article key={id} className="reel-item">
              <button
                type="button"
                className="reel-card"
                aria-label={`Open reel ${num}`}
                onClick={() => setActiveIndex(index)}
              >
                <div className={`reel-thumb-wrap ${phClass}`}>
                  <img
                    className="reel-thumb"
                    src={getPosterSrc(num)}
                    alt={`Reel ${num}`}
                    loading="lazy"
                    decoding="async"
                  />
                  <span className="reel-play-badge" aria-hidden="true" />
                </div>
                {tag && (
                  <div className="reel-info">
                    <span className="reel-tag">{tag}</span>
                  </div>
                )}
              </button>
            </article>
          ))}
        </div>

        {activeReel && (
          <div
            className="reel-modal"
            role="dialog"
            aria-modal="true"
            aria-label={`Reel ${activeReel.num}`}
            onClick={() => setActiveIndex(null)}
          >
            <button
              type="button"
              className="reel-modal-close"
              aria-label="Close video"
              onClick={() => setActiveIndex(null)}
            >
              ×
            </button>

            <button
              type="button"
              className="reel-modal-nav reel-modal-nav--prev"
              aria-label="Previous reel"
              onClick={(e) => {
                e.stopPropagation();
                setActiveIndex((i) => (i - 1 + reels.length) % reels.length);
              }}
            >
              ‹
            </button>

            <div className="reel-modal-content" onClick={(event) => event.stopPropagation()}>
              <div className="reel-player-frame">
                <video
                  key={activeReel.id}
                  ref={playerRef}
                  className="reel-modal-video"
                  poster={getPosterSrc(activeReel.num)}
                  controls
                  playsInline
                  preload="metadata"
                  onWaiting={() => { if (!hasError && !needsManualPlay) setIsBuffering(true); }}
                  onCanPlay={() => setIsBuffering(false)}
                  onPlaying={() => {
                    setIsBuffering(false);
                    setNeedsManualPlay(false);
                    if (playerRef.current && !playerRef.current.muted) {
                      setIsMutedAutoplay(false);
                    }
                  }}
                  onVolumeChange={() => {
                    if (playerRef.current && !playerRef.current.muted) {
                      setIsMutedAutoplay(false);
                    }
                  }}
                />

                {isBuffering && !hasError && (
                  <div className="reel-modal-spinner" aria-label="Loading video">
                    <span />
                  </div>
                )}

                {isMutedAutoplay && !hasError && (
                  <button
                    type="button"
                    className="reel-unmute-pill"
                    onClick={handleUnmute}
                  >
                    Tap for sound
                  </button>
                )}

                {needsManualPlay && !hasError && (
                  <button
                    type="button"
                    className="reel-manual-play"
                    aria-label="Play reel"
                    onClick={handleManualPlay}
                  >
                    <span className="reel-manual-play-icon" aria-hidden="true" />
                  </button>
                )}

                {hasError && (
                  <div className="reel-modal-error">
                    <p>Couldn&apos;t load this reel.</p>
                    <button
                      type="button"
                      className="btn btn--outline reel-retry-btn"
                      onClick={() => setRetryNonce((n) => n + 1)}
                    >
                      Retry
                    </button>
                  </div>
                )}
              </div>

              <div className="reel-modal-meta">
                <span>{activeIndex + 1} / {reels.length}</span>
              </div>
            </div>

            <button
              type="button"
              className="reel-modal-nav reel-modal-nav--next"
              aria-label="Next reel"
              onClick={(e) => {
                e.stopPropagation();
                setActiveIndex((i) => (i + 1) % reels.length);
              }}
            >
              ›
            </button>
          </div>
        )}

        <div className="section-cta">
          <button className="btn btn--outline" onClick={() => scrollTo('contact')}>Commission a Reel</button>
        </div>

      </div>
    </section>
  );
}
