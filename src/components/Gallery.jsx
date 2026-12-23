import { memo, useState, useEffect, useRef, useCallback, useId } from 'react';
import { ASSETS } from '../data/assets';
import { GALLERY_ITEMS } from '../data/repertoire';
import { KasumiCloud, SeigaihaPattern, WaveOrnament } from './JapaneseMotifs';

const AUTO_SLIDE_MS = 5000;
const THUMB_WINDOW_RADIUS = 30;

/**
 * Corner Kinpaku-Gold & Sky-Crystal Lattice Bracket (Kanagu Filigree)
 */
const GalleryCornerFiligree = memo(function GalleryCornerFiligree({ pos }) {
  return (
    <svg
      className={`gcorner ${pos}`}
      viewBox="0 0 40 40"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M 2 35 V 9 C 2 5.134 5.134 2 9 2 H 35"
        stroke="#fde68a"
        strokeOpacity="0.86"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <path
        d="M 6.5 26 V 11.5 C 6.5 8.739 8.739 6.5 11.5 6.5 H 26"
        stroke="#7dd3fc"
        strokeOpacity="0.62"
        strokeWidth="1.05"
        strokeLinecap="round"
      />
      <path
        d="M 10.5 6.8 Q 10.5 10.5 14.2 10.5 Q 10.5 10.5 10.5 14.2 Q 10.5 10.5 6.8 10.5 Q 10.5 10.5 10.5 6.8 Z"
        fill="#fde68a"
      />
      <circle cx="35" cy="2" r="1.45" fill="#fde68a" />
      <circle cx="2" cy="35" r="1.45" fill="#7dd3fc" />
    </svg>
  );
});

/**
 * Tiny Filigree End-Flourish inside the Top Metadata Pillbox
 */
const GalleryPillFlourish = memo(function GalleryPillFlourish({ flip = false }) {
  return (
    <svg
      className={`gmeta-gem ${flip ? 'is-flip' : ''}`}
      viewBox="0 0 22 14"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M 1 7 H 11"
        stroke="#7dd3fc"
        strokeOpacity="0.65"
        strokeWidth="1.15"
        strokeLinecap="round"
      />
      <path
        d="M 16 2.2 Q 16 7 20.8 7 Q 16 7 16 11.8 Q 16 7 11.2 7 Q 16 7 16 2.2 Z"
        fill="#fde68a"
      />
    </svg>
  );
});

/**
 * Circular Medallion Stage Navigation Arrow (Matches Nishinami Medallion Motif)
 */
const GalleryNavMedallion = memo(function GalleryNavMedallion({ direction = 'left' }) {
  const uid = useId().replace(/:/g, '');
  const bgId = `gna-bg-${uid}`;
  const goldId = `gna-gold-${uid}`;
  const skyId = `gna-sky-${uid}`;
  const isRight = direction === 'right';

  return (
    <svg
      className={`gna-svg ${isRight ? 'is-right' : 'is-left'}`}
      viewBox="0 0 56 56"
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <radialGradient id={bgId} cx="35%" cy="28%" r="74%">
          <stop offset="0%" stopColor="#163a86" stopOpacity="0.92" />
          <stop offset="60%" stopColor="#08183e" stopOpacity="0.95" />
          <stop offset="100%" stopColor="#03091d" stopOpacity="0.96" />
        </radialGradient>
        <linearGradient id={goldId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#fffef7" />
          <stop offset="46%" stopColor="#fde08d" />
          <stop offset="100%" stopColor="#d99b26" />
        </linearGradient>
        <linearGradient id={skyId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#e0f2fe" />
          <stop offset="55%" stopColor="#38bdf8" />
          <stop offset="100%" stopColor="#2563eb" />
        </linearGradient>
      </defs>

      <circle
        className="gna-outer"
        cx="28"
        cy="28"
        r="25.6"
        fill={`url(#${bgId})`}
        stroke={`url(#${goldId})`}
        strokeWidth="1.75"
      />
      <circle
        cx="28"
        cy="28"
        r="21.4"
        stroke="#38bdf8"
        strokeOpacity="0.54"
        strokeWidth="1"
      />
      <circle
        cx="28"
        cy="28"
        r="18.2"
        stroke="#fde08d"
        strokeOpacity="0.3"
        strokeWidth="0.85"
        strokeDasharray="2.5 2.5"
      />

      {/* Top & bottom star finials */}
      <path
        d="M28 0.4 Q28 3.3 30.5 3.3 Q28 3.3 28 6.2 Q28 3.3 25.5 3.3 Q28 3.3 28 0.4 Z"
        fill="#fde68a"
      />
      <path
        d="M28 49.8 Q28 52.7 30.5 52.7 Q28 52.7 28 55.6 Q28 52.7 25.5 52.7 Q28 52.7 28 49.8 Z"
        fill="#fde68a"
      />

      {/* Sculpted winged spearhead */}
      <g className="gna-spear">
        <path
          d="M33.2 17.6 L18.4 28 L33.2 38.4 L28.0 28 Z"
          fill={`url(#${goldId})`}
          stroke="#fffef7"
          strokeWidth="0.8"
          strokeLinejoin="round"
        />
        <path
          d="M37.0 21.4 L27.5 28 L37.0 34.6"
          stroke={`url(#${skyId})`}
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="36.2" cy="28" r="1.65" fill="#fde68a" />
      </g>
    </svg>
  );
});

export default memo(function Gallery({ lang, t, onOpenModal }) {
  const total = GALLERY_ITEMS.length;
  const [activeIdx, setActiveIdx] = useState(0);
  const [prevImg, setPrevImg] = useState('');
  const [stripCenterIdx, setStripCenterIdx] = useState(0);

  const stripRef = useRef(null);
  const swipeRef = useRef({ active: false, startX: 0, moved: false });
  const scrollRafRef = useRef(0);
  const fadeClearRef = useRef(0);

  const goToSlide = useCallback(
    (nextIdx) => {
      if (!total) return;
      const wrapped = ((nextIdx % total) + total) % total;
      setActiveIdx((curr) => {
        if (curr === wrapped) return curr;
        const currSrc = GALLERY_ITEMS[curr]?.image || '';
        if (currSrc) {
          setPrevImg(currSrc);
          if (fadeClearRef.current) window.clearTimeout(fadeClearRef.current);
          fadeClearRef.current = window.setTimeout(() => {
            setPrevImg('');
            fadeClearRef.current = 0;
          }, 460);
        }
        return wrapped;
      });
      setStripCenterIdx(wrapped);
    },
    [total]
  );

  useEffect(() => {
    return () => {
      if (fadeClearRef.current) window.clearTimeout(fadeClearRef.current);
      if (scrollRafRef.current) cancelAnimationFrame(scrollRafRef.current);
    };
  }, []);

  // Constant 5-second auto-advance (resets cleanly whenever activeIdx changes)
  useEffect(() => {
    if (total <= 1) return;
    const timer = window.setTimeout(() => {
      if (!document.hidden) {
        goToSlide(activeIdx + 1);
      }
    }, AUTO_SLIDE_MS);

    return () => window.clearTimeout(timer);
  }, [activeIdx, total, goToSlide]);

  // Deterministic horizontal centering inside .gstrip — zero DOM reflow or mid-transition jitter
  useEffect(() => {
    const strip = stripRef.current;
    if (!strip) return;
    const styles = window.getComputedStyle(strip);
    const thumbW = parseFloat(styles.getPropertyValue('--gth-w')) || 32;
    const gap = parseFloat(styles.getPropertyValue('--gth-gap')) || 4;
    const targetLeft = activeIdx * (thumbW + gap);

    strip.scrollTo({
      left: Math.max(0, targetLeft),
      behavior: 'smooth'
    });
  }, [activeIdx]);

  // Track manual horizontal scrubbing on large (900+) galleries so windowed thumbnails mount smoothly
  function handleStripScroll() {
    if (total <= THUMB_WINDOW_RADIUS * 2) return;
    if (scrollRafRef.current) return;
    scrollRafRef.current = requestAnimationFrame(() => {
      scrollRafRef.current = 0;
      const strip = stripRef.current;
      if (!strip || strip.scrollWidth <= 0) return;
      const ratio =
        (strip.scrollLeft + strip.clientWidth * 0.5) / strip.scrollWidth;
      const approxIdx = Math.min(
        total - 1,
        Math.max(0, Math.round(ratio * total))
      );
      setStripCenterIdx(approxIdx);
    });
  }

  function onStagePointerDown(e) {
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    swipeRef.current = { active: true, startX: e.clientX, moved: false };
  }

  function onStagePointerMove(e) {
    if (!swipeRef.current.active) return;
    if (Math.abs(e.clientX - swipeRef.current.startX) > 14) {
      swipeRef.current.moved = true;
    }
  }

  function onStagePointerUp(e) {
    if (!swipeRef.current.active) return;
    const dx = e.clientX - swipeRef.current.startX;
    swipeRef.current.active = false;

    if (Math.abs(dx) > 42) {
      goToSlide(dx < 0 ? activeIdx + 1 : activeIdx - 1);
      window.setTimeout(() => {
        swipeRef.current.moved = false;
      }, 60);
      return;
    }
    window.setTimeout(() => {
      swipeRef.current.moved = false;
    }, 60);
  }

  function handleStageClick() {
    if (swipeRef.current.moved || !onOpenModal || !activeItem) return;
    onOpenModal({
      image: activeItem.image,
      images: activeItem.images || [activeItem.image],
      initialIndex: activeItem.initialIndex || 0,
      badge: activeItem.badge ? activeItem.badge[lang] : '',
      meta: activeItem.meta ? activeItem.meta[lang] : '',
      title: activeItem.title[lang],
      location: activeItem.subtitle ? activeItem.subtitle[lang] : '',
      description: activeItem.description ? activeItem.description[lang] : '',
      link: activeItem.link
    });
  }

  if (!total) return null;
  const activeItem = GALLERY_ITEMS[activeIdx] || GALLERY_ITEMS[0];
  const useWindowing = total > THUMB_WINDOW_RADIUS * 2;
  const padLen = Math.max(2, String(total).length);
  const formattedIdx = String(activeIdx + 1).padStart(padLen, '0');
  const formattedTotal = String(total).padStart(padLen, '0');

  return (
    <section className="sec-d sec-fit" id="gallery" data-expanded="false">
      <SeigaihaPattern className="sec-seigaiha-tr" variant="dark" />
      <KasumiCloud className="sec-cloud-tl" variant="light" shape="zuiun-billow" />
      <KasumiCloud className="sec-cloud-br" variant="gold" shape="suyari-c" />

      <div className="c" style={{ position: 'relative', zIndex: 1 }}>
        <div className="tc sec-hd-compact">
          <span className="eye l">{t.gal_eye}</span>
          <h2 className="st">{t.gal_title}</h2>
          <WaveOrnament variant="dark" />
        </div>

        <div
          className="gviewer"
          tabIndex={0}
          aria-roledescription="carousel"
          aria-label={t.gal_title}
          onKeyDown={(e) => {
            if (e.key === 'ArrowRight') {
              e.preventDefault();
              goToSlide(activeIdx + 1);
            } else if (e.key === 'ArrowLeft') {
              e.preventDefault();
              goToSlide(activeIdx - 1);
            }
          }}
        >
          {/* Main Stage: Locked Box Geometry + Single Active Full Photo */}
          <div
            className="gstage"
            onPointerDown={onStagePointerDown}
            onPointerMove={onStagePointerMove}
            onPointerUp={onStagePointerUp}
            onPointerCancel={() => {
              swipeRef.current.active = false;
            }}
            onClick={handleStageClick}
          >
            {/* 4 Stylized Kinpaku Corner Lattice Brackets */}
            <GalleryCornerFiligree pos="is-tl" />
            <GalleryCornerFiligree pos="is-tr" />
            <GalleryCornerFiligree pos="is-bl" />
            <GalleryCornerFiligree pos="is-br" />

            {/* Stylized Double-Rimmed Frosted Metadata Pillbox */}
            <div className="gmeta-pill">
              <GalleryPillFlourish />
              <div className="gmeta-copy">
                <strong className="gmeta-title">{activeItem.title[lang]}</strong>
                {activeItem.subtitle?.[lang] && (
                  <span className="gmeta-sub">{activeItem.subtitle[lang]}</span>
                )}
              </div>
              <GalleryPillFlourish flip />
            </div>

            {/* Outgoing image stays briefly behind incoming photo so frame never flashes empty */}
            {prevImg && prevImg !== activeItem.image && (
              <img
                src={prevImg}
                alt=""
                aria-hidden="true"
                className="gstage-img is-prev-layer"
                decoding="async"
                draggable={false}
              />
            )}

            <img
              key={activeItem.id}
              src={activeItem.image}
              alt={activeItem.title[lang]}
              className="gstage-img"
              decoding="async"
              draggable={false}
              onError={(e) => {
                e.currentTarget.onerror = null;
                e.currentTarget.src = ASSETS.era.hac_rua;
              }}
            />

            {/* Stylized Medallion Navigation Arrows */}
            <button
              type="button"
              className="gstage-nav is-prev"
              aria-label={t.gal_prev}
              onMouseDown={(e) => e.preventDefault()}
              onClick={(e) => {
                e.stopPropagation();
                goToSlide(activeIdx - 1);
              }}
            >
              <GalleryNavMedallion direction="left" />
            </button>
            <button
              type="button"
              className="gstage-nav is-next"
              aria-label={t.gal_next}
              onMouseDown={(e) => e.preventDefault()}
              onClick={(e) => {
                e.stopPropagation();
                goToSlide(activeIdx + 1);
              }}
            >
              <GalleryNavMedallion direction="right" />
            </button>

            {/* Stylized Jewel-Rimmed Counter Pillbox */}
            <span className="gstage-cnt" aria-live="off">
              <span className="gstage-cnt-gem" aria-hidden="true">✦</span>
              <span>
                {formattedIdx} <span className="gstage-cnt-sep">/</span> {formattedTotal}
              </span>
            </span>
          </div>

          {/* Bottom Continuous Filmstrip Scrubber with 5s Cadence Hairline & Edge Vignettes */}
          <div className="gstrip-wrap">
            <span
              key={`prog-${activeIdx}`}
              className="gstrip-prog"
              aria-hidden="true"
            />
            <div
              className="gstrip"
              ref={stripRef}
              role="tablist"
              onScroll={handleStripScroll}
            >
              {GALLERY_ITEMS.map((item, idx) => {
                const isAct = idx === activeIdx;
                const shouldMountThumb =
                  !useWindowing ||
                  isAct ||
                  Math.abs(idx - activeIdx) <= THUMB_WINDOW_RADIUS ||
                  Math.abs(idx - stripCenterIdx) <= THUMB_WINDOW_RADIUS;

                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={isAct}
                    aria-label={`${item.title[lang]} (${idx + 1}/${total})`}
                    className={`gthumb ${isAct ? 'is-act' : ''}`}
                    onMouseDown={(e) => e.preventDefault()}
                    onClick={() => goToSlide(idx)}
                  >
                    {shouldMountThumb && (
                      <img
                        src={item.thumb || item.image}
                        alt=""
                        loading="lazy"
                        decoding="async"
                        draggable={false}
                        style={
                          item.imgPos ? { objectPosition: item.imgPos } : undefined
                        }
                        onError={(e) => {
                          e.currentTarget.onerror = null;
                          e.currentTarget.src = ASSETS.era.hac_rua;
                        }}
                      />
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
});
