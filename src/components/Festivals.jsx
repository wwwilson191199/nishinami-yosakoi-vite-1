import { memo, useMemo, useState, useRef, useEffect, useCallback } from 'react';
import { ASSETS } from '../data/assets';
import { FESTIVALS } from '../data/festivals';
import {
  KasumiCloud,
  SeigaihaPattern,
  WaveOrnament,
  FantasyMedallionArrow
} from './JapaneseMotifs';

export default memo(function Festivals({ lang, t, onOpenModal }) {
  const [filter, setFilter] = useState('all');
  const [fadeState, setFadeState] = useState({ left: false, right: true });
  const trackRef = useRef(null);
  const dragState = useRef({ active: false, pointerId: -1, startX: 0, scrollStart: 0, moved: false });
  const snapReleaseTimerRef = useRef(0);
  const dragResetTimerRef = useRef(0);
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
    window.addEventListener('resize', handleResize, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      if (scrollRafRef.current) cancelAnimationFrame(scrollRafRef.current);
      window.removeEventListener('resize', handleResize);
      if (snapReleaseTimerRef.current) clearTimeout(snapReleaseTimerRef.current);
      if (dragResetTimerRef.current) clearTimeout(dragResetTimerRef.current);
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
    dragState.current = {
      active: true,
      pointerId: e.pointerId,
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
    if (!dragState.current.moved && Math.abs(dx) > 6) {
      dragState.current.moved = true;
      el.classList.add('is-dragging');
      try {
        el.setPointerCapture(dragState.current.pointerId);
      } catch {
        // ignore if pointer capture unavailable
      }
    }
    if (dragState.current.moved) {
      el.scrollLeft = dragState.current.scrollStart - dx;
    }
  }

  function onPointerUp() {
    if (!dragState.current.active) return;
    const { moved, pointerId } = dragState.current;
    dragState.current.active = false;

    const el = trackRef.current;
    if (el && moved) {
      try {
        if (el.hasPointerCapture(pointerId)) el.releasePointerCapture(pointerId);
      } catch {
        // ignore
      }
    }

    const m = getTrackMetrics();
    if (m && m.stride > 0) {
      if (moved) {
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
    } else if (el) {
      el.classList.remove('is-dragging');
    }

    if (dragResetTimerRef.current) clearTimeout(dragResetTimerRef.current);
    dragResetTimerRef.current = window.setTimeout(() => {
      dragState.current.moved = false;
      dragResetTimerRef.current = 0;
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

      <div className="c sec-z1">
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
            <FantasyMedallionArrow direction="left" />
          </button>

          <div className={maskClass}>
            <div
              className="htl-track"
              ref={trackRef}
              onScroll={updateEdgeFades}
              onPointerDown={onPointerDown}
              onPointerMove={onPointerMove}
              onPointerUp={onPointerUp}
              onPointerCancel={onPointerUp}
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
                              <span className="tli-cnt" >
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
            <FantasyMedallionArrow direction="right" />
          </button>
        </div>
      </div>
    </section>
  );
});
