import { Fragment, memo, useState, useEffect } from 'react';
import { ASSETS } from '../data/assets';
import { KasumiCloud } from './JapaneseMotifs';
import { upscaleHeroWithFacialIntegrity } from '../utils/upscaleHeroImage';

function GoldFiligreeWing({ flip = false }) {
  return (
    <svg
      className={`hslogan-wing ${flip ? 'is-flip' : ''}`}
      viewBox="0 0 92 18"
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={flip ? 'hwg-r' : 'hwg-l'} x1="0%" y1="50%" x2="100%" y2="50%">
          <stop offset="0%" stopColor="#fde08d" stopOpacity="0" />
          <stop offset="55%" stopColor="#fde08d" stopOpacity="0.82" />
          <stop offset="100%" stopColor="#f5c451" stopOpacity="1" />
        </linearGradient>
      </defs>
      <path
        d="M 2 9 H 54"
        stroke={`url(#${flip ? 'hwg-r' : 'hwg-l'})`}
        strokeWidth="1.35"
        strokeLinecap="round"
      />
      <path
        d="M 54 9 C 59 4, 65 4, 69 9 C 72 13, 76 12, 78 9"
        stroke="#fde68a"
        strokeWidth="1.45"
        strokeLinecap="round"
      />
      <path
        d="M 85 3.2 Q 85 9 90.8 9 Q 85 9 85 14.8 Q 85 9 79.2 9 Q 85 9 85 3.2 Z"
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
      <circle cx="3" cy="7" r="1.15" fill="#fde68a" fillOpacity="0.85" />
      <path
        d="M 11 2.1 Q 11 7 15.9 7 Q 11 7 11 11.9 Q 11 7 6.1 7 Q 11 7 11 2.1 Z"
        fill="#fde68a"
      />
      <circle cx="19" cy="7" r="1.15" fill="#fde68a" fillOpacity="0.85" />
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
      const targetW = Math.min(
        3200,
        Math.max(2200, Math.round((window.innerWidth || 1920) * Math.min(window.devicePixelRatio || 1.25, 1.75)))
      );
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
          <h1 className="htitle">Nishinami Yosakoi</h1>
          <span className="hsub">{t.hero_sub}</span>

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

        <div className="hstats">
          <div>
            <div className="hsv">~100</div>
            <div className="hsl">{t.st_mem}</div>
          </div>
          <div>
            <div className="hsv">{t.st_yrs_val}</div>
            <div className="hsl">{t.st_yrs}</div>
          </div>
          <div>
            <div className="hsv">9+</div>
            <div className="hsl">{t.st_rep}</div>
          </div>
        </div>
      </div>
    </section>
  );
});
