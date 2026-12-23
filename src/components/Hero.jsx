import { Fragment, memo, useState, useEffect } from 'react';
import { ASSETS } from '../data/assets';
import { KasumiCloud } from './JapaneseMotifs';
import { upscaleHeroWithFacialIntegrity } from '../utils/upscaleHeroImage';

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

const HERO_SOURCES = [ASSETS.hero, ...(ASSETS.heroFallbacks || [])];

export default memo(function Hero({ t }) {
  const [srcIdx, setSrcIdx] = useState(0);
  const [upscaledSrc, setUpscaledSrc] = useState('');

  const rawSrc = HERO_SOURCES[srcIdx];
  const sloganParts = t.hero_slogan_parts || [t.hero_slogan];

  useEffect(() => {
    let cancelled = false;
    setUpscaledSrc('');

    // Defer 4K Web Worker upscaler to idle time so initial scroll & animations get 100% frame budget
    const runUpscale = () => {
      if (cancelled) return;
      const vw = window.innerWidth || 1920;
      const dpr = Math.min(window.devicePixelRatio || 1.25, 1.75);
      const minTarget = vw <= 820 ? 1280 : 2200;
      const targetW = Math.min(3200, Math.max(minTarget, Math.round(vw * dpr)));
      upscaleHeroWithFacialIntegrity(rawSrc, targetW).then((hdBlobUrl) => {
        if (!cancelled && hdBlobUrl) {
          setUpscaledSrc(hdBlobUrl);
        }
      });
    };

    let idleId = null;
    let timer = null;
    if ('requestIdleCallback' in window) {
      idleId = window.requestIdleCallback(runUpscale, { timeout: 1400 });
    } else {
      timer = setTimeout(runUpscale, 650);
    }

    return () => {
      cancelled = true;
      if (idleId !== null && 'cancelIdleCallback' in window) {
        window.cancelIdleCallback(idleId);
      }
      if (timer !== null) clearTimeout(timer);
    };
  }, [rawSrc]);

  function handleHeroImgError() {
    setUpscaledSrc('');
    setSrcIdx((prev) => (prev + 1 < HERO_SOURCES.length ? prev + 1 : prev));
  }

  return (
    <section className="hero" id="hero">
      <div className="hbg">
        <img
          src={upscaledSrc || rawSrc}
          className={upscaledSrc ? 'is-upscaled' : 'is-raw'}
          alt="Nishinami Yosakoi full team performing Hạc trên lưng rùa at Vietnam Yosakoi Festival 2026"
          fetchPriority="high"
          decoding="async"
          onError={handleHeroImgError}
        />
      </div>
      <div className="hscrim" />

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
