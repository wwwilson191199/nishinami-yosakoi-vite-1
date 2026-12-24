import { Fragment, memo, useState, useEffect, useRef, useCallback } from 'react';
import { ASSETS } from '../data/assets';
import { KasumiCloud } from './JapaneseMotifs';

function GoldFiligreeWing({ flip = false }) {
  const gradId = flip ? 'hwg-r' : 'hwg-l';
  const skyGradId = flip ? 'hws-r' : 'hws-l';
  return (
    <svg
      className={`hslogan-wing ${flip ? 'is-flip' : ''}`}
      viewBox="0 0 100 18"
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={gradId} x1="0%" y1="50%" x2="100%" y2="50%">
          <stop offset="0%" stopColor="#7dd3fc" stopOpacity="0" />
          <stop offset="45%" stopColor="#bae6fd" stopOpacity="0.65" />
          <stop offset="100%" stopColor="#fde68a" stopOpacity="0.98" />
        </linearGradient>
        <linearGradient id={skyGradId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#fffef7" />
          <stop offset="55%" stopColor="#fde68a" />
          <stop offset="100%" stopColor="#38bdf8" />
        </linearGradient>
      </defs>
      <path
        d="M 2 9 H 58"
        stroke={`url(#${gradId})`}
        strokeWidth="1.35"
        strokeLinecap="round"
      />
      <path
        d="M 58 9 C 63 3.8, 70 3.8, 74 9 C 77 13, 82 12, 84 9"
        stroke={`url(#${skyGradId})`}
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <path
        d="M 92 2.8 Q 92 9 98.2 9 Q 92 9 92 15.2 Q 92 9 85.8 9 Q 92 9 92 2.8 Z"
        fill="#fde68a"
      />
    </svg>
  );
}

function SloganSeparator() {
  return (
    <svg
      className="hslogan-sep"
      viewBox="0 0 22 14"
      fill="none"
      aria-hidden="true"
    >
      <circle cx="3" cy="7" r="1.2" fill="#7dd3fc" fillOpacity="0.9" />
      <path
        d="M 11 1.8 Q 11 7 16.2 7 Q 11 7 11 12.2 Q 11 7 5.8 7 Q 11 7 11 1.8 Z"
        fill="#fde68a"
      />
      <circle cx="19" cy="7" r="1.2" fill="#7dd3fc" fillOpacity="0.9" />
    </svg>
  );
}

export default memo(function Hero({ t }) {
  const [posterLoaded, setPosterLoaded] = useState(false);
  const [shouldMountVideo, setShouldMountVideo] = useState(false);
  const [videoReady, setVideoReady] = useState(false);

  const sectionRef = useRef(null);
  const posterRef = useRef(null);
  const videoRef = useRef(null);
  const isHeroInViewRef = useRef(true);

  const sloganParts = t.hero_slogan_parts || [t.hero_slogan];

  const handlePosterReady = useCallback(() => {
    setPosterLoaded(true);
  }, []);

  // Guarantee poster loads & paints FIRST before mounting or streaming the background loop video
  useEffect(() => {
    if (posterRef.current?.complete) {
      setPosterLoaded(true);
      return undefined;
    }
    const fallbackTimer = window.setTimeout(() => {
      setPosterLoaded(true);
    }, 1800);
    return () => window.clearTimeout(fallbackTimer);
  }, []);

  useEffect(() => {
    if (!posterLoaded) return undefined;
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return undefined;

    let raf2 = 0;
    const raf1 = requestAnimationFrame(() => {
      raf2 = requestAnimationFrame(() => {
        setShouldMountVideo(true);
      });
    });

    return () => {
      cancelAnimationFrame(raf1);
      if (raf2) cancelAnimationFrame(raf2);
    };
  }, [posterLoaded]);

  // Pause hero loop cleanly whenever #hero is scrolled off-screen or browser tab is hidden
  useEffect(() => {
    if (!shouldMountVideo) return undefined;
    const secEl = sectionRef.current;

    function syncPlayback() {
      const vid = videoRef.current;
      if (!vid) return;
      if (isHeroInViewRef.current && !document.hidden) {
        const p = vid.play();
        if (p && typeof p.catch === 'function') p.catch(() => {});
      } else {
        vid.pause();
      }
    }

    let obs = null;
    if (secEl && 'IntersectionObserver' in window) {
      obs = new IntersectionObserver(
        (entries) => {
          if (entries[0]) {
            isHeroInViewRef.current = entries[0].isIntersecting;
            syncPlayback();
          }
        },
        { rootMargin: '100px 0px 100px 0px' }
      );
      obs.observe(secEl);
    }

    document.addEventListener('visibilitychange', syncPlayback);
    return () => {
      if (obs) obs.disconnect();
      document.removeEventListener('visibilitychange', syncPlayback);
    };
  }, [shouldMountVideo]);

  return (
    <section className="hero" id="hero" ref={sectionRef}>
      <div className="hbg">
        {/* Step 1: Load & paint static hero-poster.jpg FIRST with high priority */}
        <img
          ref={posterRef}
          src={ASSETS.heroPoster}
          className="hbg-poster"
          alt="Nishinami Yosakoi stage performance"
          fetchPriority="high"
          decoding="sync"
          onLoad={handlePosterReady}
          onError={handlePosterReady}
        />

        {/* Step 2: Mount & stream muted stage loop only AFTER poster has painted */}
        {shouldMountVideo && (
          <video
            ref={videoRef}
            className={`hbg-video ${videoReady ? 'is-ready' : ''}`}
            poster={ASSETS.heroPoster}
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            aria-hidden="true"
            onCanPlay={() => setVideoReady(true)}
            onPlaying={() => setVideoReady(true)}
          >
            <source src={ASSETS.heroVideoWebm} type="video/webm" />
            <source src={ASSETS.heroVideoMp4} type="video/mp4" />
          </video>
        )}
      </div>

      {/* Clean 50% Navy Dim Scrim */}
      <div className="hscrim" aria-hidden="true" />

      <KasumiCloud className="h-cloud-l" variant="gold" shape="zuiun-wing" />
      <KasumiCloud className="h-cloud-r" variant="light" shape="suyari-a" flip />

      <div className="c hgrid">
        <div className="htop">
          <div className="hcrest">
            <img src={ASSETS.crest} alt="Official Nishinami Yosakoi Crest" />
          </div>

          <h1 className="htitle">NISHINAMI YOSAKOI</h1>

          <div className="hsub-row">
            <span className="hsub-line" aria-hidden="true" />
            <span className="hsub">{t.hero_sub}</span>
            <span className="hsub-line is-r" aria-hidden="true" />
          </div>

          <div className="hslogan" aria-label={t.hero_slogan}>
            <GoldFiligreeWing />
            <span className="hslogan-words">
              {sloganParts.map((part, idx) => (
                <Fragment key={idx}>
                  {idx > 0 && <SloganSeparator />}
                  <span className="hslogan-txt">{part}</span>
                </Fragment>
              ))}
            </span>
            <GoldFiligreeWing flip />
          </div>
        </div>

        <div className="hsp" />
      </div>
    </section>
  );
});
