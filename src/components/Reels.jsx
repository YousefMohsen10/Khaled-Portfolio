import { useRef, useState } from 'react';

function scrollTo(id) {
  const el = document.getElementById(id);
  if (!el) return;
  window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 80, behavior: 'smooth' });
}

// Map each reel number to its Cloudinary URL (or null to fall back to local file)
const cloudinaryUrls = {
  1: 'https://res.cloudinary.com/ekeg3vhw/video/upload/v1795269457/reel_1__compressed.mp4',
  2: 'https://res.cloudinary.com/ekeg3vhw/video/upload/v1795269594/reel_3__compressed.mp4',
  3: 'https://res.cloudinary.com/ekeg3vhw/video/upload/v1795269527/reel_4__compressed.mp4',
  4: 'https://res.cloudinary.com/ekeg3vhw/video/upload/v1795269691/reel_5__compressed.mp4',
  5: 'https://res.cloudinary.com/ekeg3vhw/video/upload/v1795269721/reel_6__compressed.mp4',
  6: 'https://res.cloudinary.com/ekeg3vhw/video/upload/v1795269703/reel_7__compressed.mp4',
  7: 'https://res.cloudinary.com/ekeg3vhw/video/upload/v1795269829/reel_8__compressed.mp4',
  8: 'https://res.cloudinary.com/ekeg3vhw/video/upload/v1795269846/reel_9__compressed.mp4',
  9: 'https://res.cloudinary.com/ekeg3vhw/video/upload/v1795269873/reel_10__compressed.mp4',
  10: 'https://res.cloudinary.com/ekeg3vhw/video/upload/v1795269946/reel_11__compressed.mp4',
  11: 'https://res.cloudinary.com/ekeg3vhw/video/upload/v1795269960/reel_12__compressed.mp4',
  12: 'https://res.cloudinary.com/ekeg3vhw/video/upload/v1795270365/reel_16__compressed.mp4',
  13: 'https://res.cloudinary.com/ekeg3vhw/video/upload/v1795270383/reel_19__compressed.mp4',
  14: 'https://res.cloudinary.com/ekeg3vhw/video/upload/v1795270611/reel_25__compressed.mp4',
  15: 'https://res.cloudinary.com/ekeg3vhw/video/upload/v1795270665/reel_29__compressed.mp4',
  16: 'https://res.cloudinary.com/ekeg3vhw/video/upload/v1798376581/2026_12_06_22_20_IMG_9339.mp4',
  17: 'https://res.cloudinary.com/ekeg3vhw/video/upload/v1798376655/2026_11_26_01_31_IMG_8142.mp4',
  18: 'https://res.cloudinary.com/ekeg3vhw/video/upload/v1798376657/2026_11_29_23_02_IMG_8350.mp4',
  19: 'https://res.cloudinary.com/ekeg3vhw/video/upload/v1798376681/2026_11_26_01_44_IMG_8143.mp4',
};

function getVideoSrc(num) {
  return cloudinaryUrls[num] ?? `/videos/reel (${num}).MOV`;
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
  const videoRefs = useRef({});
  const [playingId, setPlayingId] = useState(null);

  const handleToggle = (id) => {
    const clicked = videoRefs.current[id];
    if (!clicked) return;

    // pause all other videos
    Object.entries(videoRefs.current).forEach(([vid, el]) => {
      if (vid !== id && el && !el.paused) {
        el.pause();
        el.currentTime = 0;
      }
    });

    if (clicked.paused) {
      clicked.muted = false;        // unmute on first user tap (gesture allows audio)
      clicked.play().catch(() => {
        // if play fails (e.g. strict browser policy), keep muted and retry
        clicked.muted = true;
        clicked.play().catch(() => { });
      });
      setPlayingId(id);
    } else {
      clicked.pause();
      setPlayingId(null);
    }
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
                  ref={(el) => { videoRefs.current[id] = el; }}
                  className={`reel-placeholder ${phClass}`}
                  src={getVideoSrc(num)}
                  poster={getPosterSrc(num)}
                  playsInline
                  muted
                  loop
                  preload="none"
                />
                {/* overlay button for reliable mobile tap */}
                <button
                  className={`reel-play-btn${playingId === id ? ' reel-play-btn--playing' : ''}`}
                  aria-label={playingId === id ? 'Pause' : 'Play'}
                  onClick={() => handleToggle(id)}
                />
                <div className="reel-info">
                  <span className="reel-tag">{tag}</span>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="section-cta">
          <button className="btn btn--outline" onClick={() => scrollTo('contact')}>Commission a Reel</button>
        </div>

      </div>
    </section>
  );
}
