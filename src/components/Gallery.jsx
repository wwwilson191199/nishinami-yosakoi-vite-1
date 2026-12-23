import { memo, useState, useEffect, useRef, useCallback } from 'react';
import { ASSETS } from '../data/assets';
import { GALLERY_ITEMS } from '../data/repertoire';
import { KasumiCloud, SeigaihaPattern, WaveOrnament } from './JapaneseMotifs';

const AUTO_SLIDE_MS = 5000;
const THUMB_WINDOW_RADIUS = 30;

export default memo(function Gallery({ lang, t, onOpenModal }) {
  const total = GALLERY_ITEMS.length;
  const [activeIdx, setActiveIdx] = useState(0);
  const [stripCenterIdx, setStripCenterIdx] = useState(0);

  const stripRef = useRef(null);
  const swipeRef = useRef({ active: false, startX: 0, moved: false });
  const scrollRafRef = useRef(0);

  const goToSlide = useCallback(
    (nextIdx) => {
      if (!total) return;
      const wrapped = ((nextIdx % total) + total) % total;
      setActiveIdx(wrapped);
      setStripCenterIdx(wrapped);
    },
    [total]
  );

  // Constant 5-second auto-advance (resets cleanly whenever activeIdx changes)
  useEffect(() => {
    if (total <= 1) return;
    const timer = window.setTimeout(() => {
      if (!document.hidden) {
        setActiveIdx((prev) => {
          const next = (prev + 1) % total;
          setStripCenterIdx(next);
          return next;
        });
      }
    }, AUTO_SLIDE_MS);

    return () => window.clearTimeout(timer);
  }, [activeIdx, total]);

  // Center the active thumbnail horizontally inside the bottom filmstrip (zero vertical page scroll)
  useEffect(() => {
    const strip = stripRef.current;
    if (!strip) return;
    const activeBtn = strip.querySelector('.gthumb.is-act');
    if (!activeBtn) return;

    const targetLeft =
      activeBtn.offsetLeft - strip.clientWidth / 2 + activeBtn.offsetWidth / 2;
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
          className="gviewer cd"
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
          {/* Main Stage: Strictly ONE Full-Resolution Photo Mounted & Loaded at a Time */}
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
            <div className="gmeta-pill">
              <strong className="gmeta-title">{activeItem.title[lang]}</strong>
              {activeItem.subtitle?.[lang] && (
                <span className="gmeta-sub">{activeItem.subtitle[lang]}</span>
              )}
            </div>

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

            <button
              type="button"
              className="gstage-nav is-prev"
              aria-label={t.gal_prev}
              onClick={(e) => {
                e.stopPropagation();
                goToSlide(activeIdx - 1);
              }}
            >
              ‹
            </button>
            <button
              type="button"
              className="gstage-nav is-next"
              aria-label={t.gal_next}
              onClick={(e) => {
                e.stopPropagation();
                goToSlide(activeIdx + 1);
              }}
            >
              ›
            </button>

            <span className="gstage-cnt" aria-live="off">
              {activeIdx + 1} / {total}
            </span>
          </div>

          {/* Bottom iOS-Photos-Style Continuous Thumbnail Scrubber Ribbon */}
          <div className="gstrip-wrap">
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
