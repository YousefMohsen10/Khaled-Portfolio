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

function formatTime(value) {
  if (!Number.isFinite(value)) return '0:00';
  const minutes = Math.floor(value / 60);
  const seconds = Math.floor(value % 60).toString().padStart(2, '0');
  return `${minutes}:${seconds}`;
}

function ControlIcon({ name }) {
  const paths = {
    play: <path d="M8 5.5v13l10-6.5-10-6.5Z" fill="currentColor" stroke="none" />,
    pause: <><path d="M8 5v14" /><path d="M16 5v14" /></>,
    volume: <><path d="M11 5 6 9H3v6h3l5 4V5Z" /><path d="M15 9a5 5 0 0 1 0 6" /><path d="M18 6a9 9 0 0 1 0 12" /></>,
    muted: <><path d="M11 5 6 9H3v6h3l5 4V5Z" /><path d="m16 9 5 6m0-6-5 6" /></>,
    fullscreen: <><path d="M8 3H5a2 2 0 0 0-2 2v3" /><path d="M16 3h3a2 2 0 0 1 2 2v3" /><path d="M21 16v3a2 2 0 0 1-2 2h-3" /><path d="M3 16v3a2 2 0 0 0 2 2h3" /></>,
  };

  return <svg className="reel-control-icon" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">{paths[name]}</svg>;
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
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(1);
  const [isMuted, setIsMuted] = useState(false);
  const playerRef = useRef(null);
  const pendingPositionRef = useRef(null);
  const pendingPlaybackRef = useRef(null);
  const scrubbingRef = useRef(false);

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

  const openReel = (reel) => setActiveReel(reel);
  const startFromBeginning = () => {
    const video = playerRef.current;
    if (!video) return;
    const shouldResume = pendingPlaybackRef.current;
    video.currentTime = pendingPositionRef.current ?? 0;
    pendingPositionRef.current = null;
    pendingPlaybackRef.current = null;
    setCurrentTime(video.currentTime);
    setDuration(video.duration || 0);
    if (shouldResume === false) video.pause();
    else video.play().catch(() => {});
  };

  const togglePlayback = () => {
    const video = playerRef.current;
    if (!video) return;
    if (video.paused) video.play().catch(() => {});
    else video.pause();
  };

  const toggleMute = () => {
    const video = playerRef.current;
    if (!video) return;
    video.muted = !video.muted;
    setIsMuted(video.muted);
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
          {reels.map(({ id, num, phClass, tag }) => (
            <article key={id} className="reel-item">
              <div className="reel-frame">
                <video
                  className={`reel-placeholder ${phClass}`}
                  src={getVideoSrc(num)}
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
                src={getVideoSrc(activeReel.num)}
                poster={getPosterSrc(activeReel.num)}
                autoPlay
                playsInline
                preload="auto"
                onLoadedMetadata={startFromBeginning}
                onTimeUpdate={(event) => {
                  if (!scrubbingRef.current) setCurrentTime(event.currentTarget.currentTime);
                }}
                onDurationChange={(event) => setDuration(event.currentTarget.duration || 0)}
                onPlay={() => setIsPlaying(true)}
                onPause={() => setIsPlaying(false)}
                onVolumeChange={(event) => {
                  setVolume(event.currentTarget.volume);
                  setIsMuted(event.currentTarget.muted);
                }}
              />
              <div className="reel-controls" aria-label="Video controls">
                <input
                  className="reel-timeline"
                  type="range"
                  min="0"
                  max={duration || 0}
                  step="0.1"
                  value={Math.min(currentTime, duration || 0)}
                  aria-label="Video timeline"
                  style={{ '--progress': `${duration ? (currentTime / duration) * 100 : 0}%` }}
                  onFocus={() => { scrubbingRef.current = true; }}
                  onBlur={() => {
                    scrubbingRef.current = false;
                    if (playerRef.current) setCurrentTime(playerRef.current.currentTime);
                  }}
                  onPointerDown={() => { scrubbingRef.current = true; }}
                  onPointerUp={() => {
                    scrubbingRef.current = false;
                    if (playerRef.current) setCurrentTime(playerRef.current.currentTime);
                  }}
                  onPointerCancel={() => { scrubbingRef.current = false; }}
                  onChange={(event) => {
                    const time = Number(event.target.value);
                    if (playerRef.current) playerRef.current.currentTime = time;
                    setCurrentTime(time);
                  }}
                />
                <div className="reel-controls-row">
                  <button className="reel-control-btn reel-play-control" onClick={togglePlayback} aria-label={isPlaying ? 'Pause' : 'Play'}>
                    <ControlIcon name={isPlaying ? 'pause' : 'play'} />
                  </button>
                  <span className="reel-time">{formatTime(currentTime)} <span>/</span> {formatTime(duration)}</span>
                  <div className="reel-control-spacer" />
                  <button className="reel-control-btn" onClick={toggleMute} aria-label={isMuted ? 'Unmute' : 'Mute'}>
                    <ControlIcon name={isMuted || volume === 0 ? 'muted' : 'volume'} />
                  </button>
                  <input
                    className="reel-volume"
                    type="range"
                    min="0"
                    max="1"
                    step="0.01"
                    value={isMuted ? 0 : volume}
                    aria-label="Volume"
                    style={{ '--volume': `${(isMuted ? 0 : volume) * 100}%` }}
                    onChange={(event) => {
                      const nextVolume = Number(event.target.value);
                      if (playerRef.current) {
                        playerRef.current.volume = nextVolume;
                        playerRef.current.muted = nextVolume === 0;
                      }
                      setVolume(nextVolume);
                      setIsMuted(nextVolume === 0);
                    }}
                  />
                  <button
                    className="reel-control-btn"
                    aria-label="Fullscreen"
                    onClick={() => {
                      const video = playerRef.current;
                      if (document.fullscreenElement) document.exitFullscreen?.();
                      else video?.requestFullscreen?.();
                    }}
                  ><ControlIcon name="fullscreen" /></button>
                </div>
              </div>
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
