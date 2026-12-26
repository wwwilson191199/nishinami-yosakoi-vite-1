import { memo, useState, useEffect, useRef, useCallback } from 'react';
import { ASSETS } from '../data/assets';
import { handleImageFallback, FALLBACK_DATA_URI } from '../utils/imageFallback';

export default memo(function Hero({ t }) {
  const [posterLoaded, setPosterLoaded] = useState(false);
  const [shouldMountVideo, setShouldMountVideo] = useState(false);
  const [videoReady, setVideoReady] = useState(false);

  // Narrow portrait screens get the smaller vertical cut; chosen once on load.
  const [videoSrc] = useState(() =>
    window.matchMedia('(max-aspect-ratio: 7/10)').matches
      ? ASSETS.heroVideoMobile
      : ASSETS.heroVideoMp4
  );

  const sectionRef = useRef(null);
  const posterRef = useRef(null);
  const videoRef = useRef(null);
  const isHeroInViewRef = useRef(true);

  const handlePosterReady = useCallback(() => {
    setPosterLoaded(true);
  }, []);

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
        <img
          ref={posterRef}
          src={ASSETS.heroPoster}
          className="hbg-poster"
          alt="Nishinami Yosakoi stage performance"
          fetchPriority="high"
          decoding="sync"
          onLoad={handlePosterReady}
          onError={(e) => {
            handleImageFallback(e, FALLBACK_DATA_URI);
            handlePosterReady();
          }}
        />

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
            <source src={videoSrc} type="video/mp4" />
          </video>
        )}
      </div>

      <div className="hscrim" aria-hidden="true" />

      <div className="c hgrid">
        <div className="htop">
          <div className="hcrest">
            <img
              src={ASSETS.crest}
              alt="Official Nishinami Yosakoi Crest"
              onError={(e) => handleImageFallback(e, FALLBACK_DATA_URI)}
            />
          </div>

          <h1 className="htitle">NISHINAMI YOSAKOI</h1>

          <p className="hsub">{t.hero_sub}</p>

          <p className="hslogan">{t.hero_slogan}</p>

          <div className="hactions">
            <a href="#booking" className="btn btn-g">
              {t.nav_cta}
            </a>
            <a href="#repertoire" className="btn btn-ol">
              {t.hero_cta_rep}
            </a>
          </div>
        </div>

        <div className="hsp" aria-hidden="true" />
      </div>
    </section>
  );
});
