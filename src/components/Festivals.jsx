import { memo, useMemo, useState, useRef, useEffect, useCallback, useId } from 'react';
import { ASSETS } from '../data/assets';
import { FESTIVALS } from '../data/festivals';
import { KasumiCloud, SeigaihaPattern, WaveOrnament } from './JapaneseMotifs';

/**
 * Circular Fantasy Medallion Side Arrow
 * Deep sapphire-glass circular box framed by concentric Kinpaku gold & sky-crystal
 * rings, 4 cardinal star-compass gems, inner crescent wave curls, and a winged spearhead.
 */
const FantasyTimelineArrow = memo(function FantasyTimelineArrow({ direction = 'left' }) {
  const uid = useId().replace(/:/g, '');
  const bgId = `ca-bg-${uid}`;
  const goldId = `ca-gold-${uid}`;
  const skyId = `ca-sky-${uid}`;
  const isRight = direction === 'right';

  return (
    <svg
      className={`fa-svg ${isRight ? 'is-right' : 'is-left'}`}
      viewBox="0 0 72 72"
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <radialGradient id={bgId} cx="36%" cy="30%" r="72%">
          <stop offset="0%" stopColor="#173c8a" stopOpacity="0.96" />
          <stop offset="58%" stopColor="#091b46" stopOpacity="0.98" />
          <stop offset="100%" stopColor="#040b22" stopOpacity="0.98" />
        </radialGradient>
        <linearGradient id={goldId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#fffef7" />
          <stop offset="44%" stopColor="#fde08d" />
          <stop offset="100%" stopColor="#d99b26" />
        </linearGradient>
        <linearGradient id={skyId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#e0f2fe" />
          <stop offset="52%" stopColor="#38bdf8" />
          <stop offset="100%" stopColor="#2563eb" />
        </linearGradient>
      </defs>

      {/* Outer circular Kinpaku gold medallion box */}
      <circle
        className="fa-outer"
        cx="36"
        cy="36"
        r="33.2"
        fill={`url(#${bgId})`}
        stroke={`url(#${goldId})`}
        strokeWidth="2.1"
      />

      {/* Concentric sky-crystal & gold filigree rings */}
      <circle
        cx="36"
        cy="36"
        r="28.2"
        stroke="#38bdf8"
        strokeOpacity="0.58"
        strokeWidth="1.15"
      />
      <circle
        cx="36"
        cy="36"
        r="24.5"
        stroke="#fde08d"
        strokeOpacity="0.34"
        strokeWidth="0.9"
        strokeDasharray="3 3"
      />

      {/* 4 Cardinal Star-Compass Finials on the Circular Rim */}
      <path
        d="M36 0.4 Q36 4.2 39.2 4.2 Q36 4.2 36 8.0 Q36 4.2 32.8 4.2 Q36 4.2 36 0.4 Z"
        fill="#fde68a"
      />
      <path
        d="M36 64.0 Q36 67.8 39.2 67.8 Q36 67.8 36 71.6 Q36 67.8 32.8 67.8 Q36 67.8 36 64.0 Z"
        fill="#fde68a"
      />
      <circle cx="4.0" cy="36" r="1.9" fill="#7dd3fc" />
      <circle cx="68.0" cy="36" r="1.9" fill="#fde68a" />

      {/* Top & Bottom Crescent Wave Curls inside the Circle */}
      <path
        d="M22 17.5 C27 13.5, 33 14.5, 36 17.5 C39 14.5, 45 13.5, 50 17.5"
        stroke="#93c5fd"
        strokeOpacity="0.68"
        strokeWidth="1.15"
        strokeLinecap="round"
      />
      <path
        d="M22 54.5 C27 58.5, 33 57.5, 36 54.5 C39 57.5, 45 58.5, 50 54.5"
        stroke="#93c5fd"
        strokeOpacity="0.68"
        strokeWidth="1.15"
        strokeLinecap="round"
      />

      {/* Sculpted Winged Fantasy Arrowhead inside the Circular Box */}
      <g className="fa-spear">
        <path
          d="M42.5 22.5 L23.5 36 L42.5 49.5 L35.8 36 Z"
          fill={`url(#${goldId})`}
          stroke="#fffef7"
          strokeWidth="0.9"
          strokeLinejoin="round"
        />
        <path
          d="M47.5 27.5 L35.2 36 L47.5 44.5"
          stroke={`url(#${skyId})`}
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="46.2" cy="36" r="2.1" fill="#fde68a" />
      </g>
    </svg>
  );
});

export default memo(function Festivals({ lang, t, onOpenModal }) {
  const [filter, setFilter] = useState('all');
  const [fadeState, setFadeState] = useState({ left: false, right: true });
  const trackRef = useRef(null);
  const dragState = useRef({ active: false, startX: 0, scrollStart: 0, moved: false });
  const snapReleaseTimerRef = useRef(0);
  const targetIdxRef = useRef({ idx: 0, until: 0 });
  const scrollRafRef = useRef(0);

  const items = useMemo(
    () =>
      filter === 'all'
        ? FESTIVALS
        : FESTIVALS.filter((item) => item.group === filter),
    [filter]
  );

  const getTrackMetrics = useCallback(() => {
    const el = trackRef.current;
    if (!el) return null;
    const slots = el.querySelectorAll('.htl-slot');
    if (!slots.length) return null;
    const firstLeft = slots[0].offsetLeft;
    const cardW = slots[0].offsetWidth;
    const stride =
      slots.length > 1
        ? slots[1].offsetLeft - firstLeft
        : cardW;
    const centerSpan = el.clientWidth - 2 * firstLeft;
    const visibleCount = cardW > 0 && centerSpan > cardW * 1.5 ? 2 : 1;
    const maxIdx = Math.max(0, slots.length - visibleCount);
    return { el, slots, firstLeft, stride, visibleCount, maxIdx };
  }, []);

  const updateEdgeFades = useCallback(() => {
    if (scrollRafRef.current) return;
    scrollRafRef.current = requestAnimationFrame(() => {
      scrollRafRef.current = 0;
      const el = trackRef.current;
      if (!el) return;
      const nextLeft = el.scrollLeft > 8;
      const nextRight = el.scrollWidth - el.clientWidth - el.scrollLeft > 8;
      setFadeState((prev) =>
        prev.left === nextLeft && prev.right === nextRight
          ? prev
          : { left: nextLeft, right: nextRight }
      );
    });
  }, []);

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;
    targetIdxRef.current = { idx: 0, until: 0 };
    el.scrollTo({ left: 0, behavior: 'smooth' });
    const raf = requestAnimationFrame(updateEdgeFades);
    const handleResize = () => {
      const m = getTrackMetrics();
      if (m && m.stride > 0) {
        const clampedIdx = Math.min(m.maxIdx, Math.max(0, Math.round(m.el.scrollLeft / m.stride)));
        m.el.scrollTo({ left: m.slots[clampedIdx].offsetLeft - m.firstLeft, behavior: 'auto' });
      }
      updateEdgeFades();
    };
    window.addEventListener('resize', handleResize);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', handleResize);
      if (snapReleaseTimerRef.current) clearTimeout(snapReleaseTimerRef.current);
    };
  }, [filter, items.length, getTrackMetrics, updateEdgeFades]);

  function scrollByCards(direction) {
    const m = getTrackMetrics();
    if (!m || m.stride <= 0) return;

    const now = performance.now();
    const baseIdx =
      now < targetIdxRef.current.until
        ? targetIdxRef.current.idx
        : Math.round(m.el.scrollLeft / m.stride);

    const nextIdx = Math.max(0, Math.min(m.maxIdx, baseIdx + direction * m.visibleCount));
    targetIdxRef.current = { idx: nextIdx, until: now + 520 };

    const targetLeft = m.slots[nextIdx].offsetLeft - m.firstLeft;
    m.el.scrollTo({ left: targetLeft, behavior: 'smooth' });
  }

  function openFestivalPopup(item) {
    if (dragState.current.moved) return;
    if (!onOpenModal) return;
    const imgs = item.images && item.images.length ? item.images : [ASSETS.era.hac_rua];
    onOpenModal({
      image: imgs[0],
      images: imgs,
      initialIndex: 0,
      badge: item.date[lang],
      meta: item.postTimestamp ? item.postTimestamp[lang] : '',
      title: item.title[lang],
      location: item.location[lang],
      description: item.details ? item.details[lang] : item.note[lang],
      link: item.link
    });
  }

  function onPointerDown(e) {
    if (e.pointerType !== 'mouse' || e.button !== 0) return;
    const el = trackRef.current;
    if (!el) return;
    if (snapReleaseTimerRef.current) {
      clearTimeout(snapReleaseTimerRef.current);
      snapReleaseTimerRef.current = 0;
    }
    el.classList.add('is-dragging');
    dragState.current = {
      active: true,
      startX: e.clientX,
      scrollStart: el.scrollLeft,
      moved: false
    };
  }

  function onPointerMove(e) {
    if (!dragState.current.active) return;
    const el = trackRef.current;
    if (!el) return;
    const dx = e.clientX - dragState.current.startX;
    if (Math.abs(dx) > 6) {
      dragState.current.moved = true;
    }
    el.scrollLeft = dragState.current.scrollStart - dx;
  }

  function onPointerUp() {
    if (!dragState.current.active) return;
    dragState.current.active = false;
    const m = getTrackMetrics();
    if (m && m.stride > 0) {
      if (dragState.current.moved) {
        const nearestIdx = Math.max(
          0,
          Math.min(m.maxIdx, Math.round(m.el.scrollLeft / m.stride))
        );
        targetIdxRef.current = { idx: nearestIdx, until: performance.now() + 440 };
        m.el.scrollTo({
          left: m.slots[nearestIdx].offsetLeft - m.firstLeft,
          behavior: 'smooth'
        });
        snapReleaseTimerRef.current = window.setTimeout(() => {
          m.el.classList.remove('is-dragging');
          snapReleaseTimerRef.current = 0;
        }, 420);
      } else {
        m.el.classList.remove('is-dragging');
      }
    }
    setTimeout(() => {
      dragState.current.moved = false;
    }, 60);
  }

  const maskClass = [
    'htl-outer',
    fadeState.left ? 'fade-l' : '',
    fadeState.right ? 'fade-r' : ''
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <section className="sec-d sec-fit" id="festivals">
      <SeigaihaPattern className="sec-seigaiha-bl" variant="dark" />
      <KasumiCloud className="sec-cloud-tl" variant="light" shape="suyari-b" />
      <KasumiCloud className="sec-cloud-tr" variant="gold" shape="zuiun-trail" flip />

      <div className="c" style={{ position: 'relative', zIndex: 1 }}>
        <div className="tc sec-hd-compact">
          <span className="eye l">{t.f_eye}</span>
          <h2 className="st">{t.f_title}</h2>
          <WaveOrnament variant="dark" />
          <p className="ss" style={{ color: 'var(--tdm)' }}>
            {t.f_sub}
          </p>
        </div>

        <div className="htl-bar">
          <div className="fbar" style={{ margin: 0 }}>
            {[
              { id: 'all', label: t.ff_all },
              { id: 'hl', label: t.ff_hl },
              { id: 'ar', label: t.ff_ar }
            ].map((btn) => (
              <button
                key={btn.id}
                type="button"
                className={`fc ${filter === btn.id ? 'act' : ''}`}
                onClick={() => setFilter(btn.id)}
              >
                {btn.label}
              </button>
            ))}
          </div>
          <div className="htl-hint">{t.f_hint}</div>
        </div>

        <div className="htl-stage">
          <button
            type="button"
            className="htl-side-btn is-left"
            onClick={() => scrollByCards(-1)}
            disabled={!fadeState.left}
            aria-label="Newer festivals"
          >
            <FantasyTimelineArrow direction="left" />
          </button>

          <div className={maskClass}>
            <div
              className="htl-track"
              ref={trackRef}
              onScroll={updateEdgeFades}
              onPointerDown={onPointerDown}
              onPointerMove={onPointerMove}
              onPointerUp={onPointerUp}
              onPointerLeave={onPointerUp}
            >
              {items.map((item) => {
                const imgs = item.images && item.images.length ? item.images : [];
                return (
                  <div
                    key={item.id}
                    className={`htl-slot ${item.highlight ? 'hl' : 'ar'}`}
                  >
                    <div className="htl-axis">
                      <span className="htl-dot" />
                      <span className="htl-date">{item.date[lang]}</span>
                    </div>

                    <article
                      className={`cd htl-card ${item.highlight ? 'hl' : ''}`}
                      role="button"
                      tabIndex={0}
                      onClick={() => openFestivalPopup(item)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          openFestivalPopup(item);
                        }
                      }}
                    >
                      {imgs.length > 0 && (
                        <div className="htl-thumb">
                          <img
                            src={imgs[0]}
                            alt={item.title[lang]}
                            loading="lazy"
                            decoding="async"
                            draggable={false}
                            onError={(e) => {
                              e.currentTarget.onerror = null;
                              e.currentTarget.src = ASSETS.era.hac_rua;
                            }}
                          />
                          <div className="htl-badges">
                            {item.postTimestamp && (
                              <span className="htl-post">{item.postTimestamp[lang]}</span>
                            )}
                            {imgs.length > 1 && (
                              <span className="tli-cnt" style={{ position: 'static' }}>
                                {imgs.length} {t.f_photos}
                              </span>
                            )}
                          </div>
                        </div>
                      )}

                      <div className="htl-body">
                        <h3>{item.title[lang]}</h3>
                        <div className="tloc">📍 {item.location[lang]}</div>
                        <p className="tnote">{item.note[lang]}</p>
                        <div className="tmore">{t.f_view}</div>
                      </div>
                    </article>
                  </div>
                );
              })}
            </div>
          </div>

          <button
            type="button"
            className="htl-side-btn is-right"
            onClick={() => scrollByCards(1)}
            disabled={!fadeState.right}
            aria-label="Past festivals"
          >
            <FantasyTimelineArrow direction="right" />
          </button>
        </div>
      </div>
    </section>
  );
});
