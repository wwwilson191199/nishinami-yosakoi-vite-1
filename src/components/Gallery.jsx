import { memo, useState, useEffect, useRef, useCallback } from 'react';
import { ASSETS } from '../data/assets';
import { GALLERY_ITEMS } from '../data/repertoire';
import {
  KasumiCloud,
  SeigaihaPattern,
  WaveOrnament,
  FantasyMedallionArrow
} from './JapaneseMotifs';

const AUTO_SLIDE_MS = 5000;
const MANUAL_BONUS_MS = 10000;
const BACK_CLEANUP_MS = 400;
const STRIP_GLIDE_MS = 320;
const THUMB_WINDOW_RADIUS = 32;

function easeOutCubic(t) {
  return 1 - Math.pow(1 - t, 3);
}

function getActiveFullscreenEl() {
  if (typeof document === 'undefined') return null;
  return document.fullscreenElement || document.webkitFullscreenElement || null;
}

/**
 * Outer-Perimeter Kinpaku-Gold & Sky-Crystal Kanagu Corner Mount
 * Geometry hugs .gviewer's 20px outer border-radius (center 25,25; radii >= 19px)
 * so 100% of the ornament lives on/outside the outer border with zero inner intrusion.
 */
const GalleryCornerFiligree = memo(function GalleryCornerFiligree({ pos }) {
  return (
    <svg
      className={`gcorner ${pos}`}
      viewBox="0 0 48 48"
      fill="none"
      aria-hidden="true"
    >
      {/* Pure vector ambient glow stroke (avoids Safari CSS filter:drop-shadow + negative scale compositing glitch) */}
      <path
        d="M 6 44 V 25 A 19 19 0 0 1 25 6 H 44"
        stroke="#f5c451"
        strokeOpacity="0.26"
        strokeWidth="5.2"
        strokeLinecap="round"
      />
      {/* Outer sky-crystal halo arc (3.5px outside outer border) */}
      <path
        d="M 2.5 39 V 25 A 22.5 22.5 0 0 1 25 2.5 H 39"
        stroke="#7dd3fc"
        strokeOpacity="0.74"
        strokeWidth="1.15"
        strokeLinecap="round"
      />
      {/* Main Kinpaku-gold clasp hugging the 2px outer border centerline */}
      <path
        d="M 6 44 V 25 A 19 19 0 0 1 25 6 H 44"
        stroke="#fde68a"
        strokeOpacity="0.96"
        strokeWidth="2.1"
        strokeLinecap="round"
      />
      {/* Outer 45-degree corner star jewel */}
      <path
        d="M 8.8 5.2 Q 8.8 8.8 12.4 8.8 Q 8.8 8.8 8.8 12.4 Q 8.8 8.8 5.2 8.8 Q 8.8 8.8 8.8 5.2 Z"
        fill="#fff7d6"
      />
      <circle cx="39" cy="2.5" r="1.4" fill="#fde68a" />
      <circle cx="2.5" cy="39" r="1.4" fill="#7dd3fc" />
    </svg>
  );
});

/**
 * Top & Bottom Center Outer-Rim Filigree Clasp
 */
const GalleryOuterCrest = memo(function GalleryOuterCrest({ pos }) {
  return (
    <svg
      className={`gframe-crest ${pos}`}
      viewBox="0 0 112 12"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M 6 6 H 44 M 68 6 H 106"
        stroke="#f5c451"
        strokeOpacity="0.24"
        strokeWidth="4.4"
        strokeLinecap="round"
      />
      <path
        d="M 6 6 H 44 M 68 6 H 106"
        stroke="#fde68a"
        strokeOpacity="0.9"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <circle cx="47.5" cy="6" r="1.35" fill="#7dd3fc" />
      <circle cx="64.5" cy="6" r="1.35" fill="#7dd3fc" />
      <path
        d="M 56 1.2 Q 56 6 60.8 6 Q 56 6 56 10.8 Q 56 6 51.2 6 Q 56 6 56 1.2 Z"
        fill="#fff7d6"
      />
    </svg>
  );
});

const FullscreenGlyph = memo(function FullscreenGlyph({ isExit }) {
  return (
    <svg
      className="gstage-fs-ico"
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
    >
      {isExit ? (
        <path
          d="M 6 2.2 V 6 H 2.2 M 10 2.2 V 6 H 13.8 M 6 13.8 V 10 H 2.2 M 10 13.8 V 10 H 13.8"
          stroke="currentColor"
          strokeWidth="1.55"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      ) : (
        <path
          d="M 2.2 6 V 2.2 H 6 M 10 2.2 H 13.8 V 6 M 2.2 10 V 13.8 H 6 M 13.8 10 V 13.8 H 10"
          stroke="currentColor"
          strokeWidth="1.55"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      )}
    </svg>
  );
});

export default memo(function Gallery({
  lang,
  t,
  onOpenModal,
  isPaused = false,
  isActiveSection = false
}) {
  const total = GALLERY_ITEMS.length;
  const initialSrc = GALLERY_ITEMS[0]?.image || '';

  const [activeIdx, setActiveIdx] = useState(0);
  const [stripCenterIdx, setStripCenterIdx] = useState(0);
  const [isInView, setIsInView] = useState(false);
  const [isDocVisible, setIsDocVisible] = useState(() =>
    typeof document === 'undefined' ? true : !document.hidden
  );

  // Fullscreen state (native Fullscreen API + seamless viewport fallback for iOS/restricted webviews)
  const [isNativeFs, setIsNativeFs] = useState(false);
  const [isFallbackFs, setIsFallbackFs] = useState(false);
  const isFullscreen = isNativeFs || isFallbackFs;

  // Auto-glide cadence: 5s default; manual interaction adds +10s (15s), then reverts to 5s (paused completely in fullscreen)
  const [isManualHold, setIsManualHold] = useState(false);
  const [timerCycle, setTimerCycle] = useState(0);

  // Double-buffered stage layers with versioned slot keys so narrower incoming photos never show old wider photos behind them
  const [buffer, setBuffer] = useState(() => ({
    front: 0,
    slots: [initialSrc, ''],
    ready: [true, false],
    keys: [1, 0]
  }));

  const sectionRef = useRef(null);
  const viewerRef = useRef(null);
  const stripRef = useRef(null);
  const stripAnimRef = useRef(0);
  const scrollRafRef = useRef(0);
  const decodeReqRef = useRef(0);
  const slotSeqRef = useRef(1);
  const lastWheelBoostRef = useRef(0);
  const prevFsRef = useRef(false);
  const fsTimerRef = useRef(0);
  const swipeTimerRef = useRef(0);
  const thumbStrideRef = useRef(50);
  const swipeRef = useRef({ active: false, startX: 0, moved: false });

  // Track actual viewport visibility so auto-glide never triggers off-screen or mid-scroll-reveal in Safari
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    if (!('IntersectionObserver' in window)) {
      setIsInView(true);
      return;
    }
    const obs = new IntersectionObserver(
      (entries) => {
        if (entries[0]) setIsInView(entries[0].isIntersecting);
      },
      { threshold: 0.18 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    function onVisChange() {
      setIsDocVisible(!document.hidden);
    }
    document.addEventListener('visibilitychange', onVisChange);
    return () => document.removeEventListener('visibilitychange', onVisChange);
  }, []);

  // Sync native browser Fullscreen API transitions (including browser Esc key exit)
  useEffect(() => {
    function onFsChange() {
      const fsEl = getActiveFullscreenEl();
      setIsNativeFs(Boolean(fsEl && viewerRef.current && fsEl === viewerRef.current));
    }
    document.addEventListener('fullscreenchange', onFsChange);
    document.addEventListener('webkitfullscreenchange', onFsChange);
    return () => {
      document.removeEventListener('fullscreenchange', onFsChange);
      document.removeEventListener('webkitfullscreenchange', onFsChange);
    };
  }, []);

  // Sync fullscreen body markers, preserve #gallery scroll-reveal classes, & resume 5s auto-glide on exit
  useEffect(() => {
    document.body.classList.toggle('is-gallery-fs', isFullscreen);
    document.body.classList.toggle('is-gallery-fs-lock', isFallbackFs);

    // Guarantee imperative scroll-reveal classes on #gallery remain intact across fullscreen transitions
    if (isFullscreen || prevFsRef.current) {
      sectionRef.current?.classList.add('is-inview', 'is-settled', 'is-live');
    }

    if (prevFsRef.current && !isFullscreen) {
      setIsInView(true);
      setIsManualHold(false);
      setTimerCycle((c) => c + 1);
    }
    prevFsRef.current = isFullscreen;
    return () => {
      document.body.classList.remove('is-gallery-fs', 'is-gallery-fs-lock');
    };
  }, [isFullscreen, isFallbackFs]);

  const enterFullscreen = useCallback(async () => {
    const el = viewerRef.current;
    if (!el) return;
    try {
      if (typeof el.requestFullscreen === 'function') {
        await el.requestFullscreen();
        return;
      }
      if (typeof el.webkitRequestFullscreen === 'function') {
        el.webkitRequestFullscreen();
        if (fsTimerRef.current) clearTimeout(fsTimerRef.current);
        fsTimerRef.current = window.setTimeout(() => {
          fsTimerRef.current = 0;
          if (!getActiveFullscreenEl()) setIsFallbackFs(true);
        }, 120);
        return;
      }
    } catch {
      // Fallback to fixed viewport fullscreen if native requestFullscreen is blocked/unsupported
    }
    setIsFallbackFs(true);
  }, []);

  const exitFullscreen = useCallback(async () => {
    const fsEl = getActiveFullscreenEl();
    if (fsEl) {
      try {
        if (typeof document.exitFullscreen === 'function') {
          await document.exitFullscreen();
        } else if (typeof document.webkitExitFullscreen === 'function') {
          document.webkitExitFullscreen();
        }
      } catch {
        // ignore
      }
    }
    setIsNativeFs(false);
    setIsFallbackFs(false);
  }, []);

  const toggleFullscreen = useCallback(
    (e) => {
      if (e) e.stopPropagation();
      if (isFullscreen) {
        exitFullscreen();
      } else {
        enterFullscreen();
      }
    },
    [isFullscreen, enterFullscreen, exitFullscreen]
  );

  const cancelStripGlide = useCallback(() => {
    if (stripAnimRef.current) {
      cancelAnimationFrame(stripAnimRef.current);
      stripAnimRef.current = 0;
    }
  }, []);

  useEffect(() => {
    return () => {
      cancelStripGlide();
      if (scrollRafRef.current) cancelAnimationFrame(scrollRafRef.current);
      if (fsTimerRef.current) clearTimeout(fsTimerRef.current);
      if (swipeTimerRef.current) clearTimeout(swipeTimerRef.current);
    };
  }, [cancelStripGlide]);

  const goToSlide = useCallback(
    (nextIdx, isManual = false) => {
      if (!total) return;
      const wrapped = ((nextIdx % total) + total) % total;
      setActiveIdx((curr) => (curr === wrapped ? curr : wrapped));
      setStripCenterIdx(wrapped);
      setIsManualHold(Boolean(isManual));
      setTimerCycle((c) => c + 1);
    },
    [total]
  );

  const bufferRef = useRef(buffer);
  bufferRef.current = buffer;

  // Pre-decode incoming image before crossfading so stage never flashes blank or leaves previous wider photo visible
  useEffect(() => {
    const nextSrc = GALLERY_ITEMS[activeIdx]?.image || '';
    if (!nextSrc) return;

    const cur = bufferRef.current;
    if (cur.slots[cur.front] === nextSrc && cur.ready[cur.front]) {
      return;
    }

    const reqId = ++decodeReqRef.current;
    let cancelled = false;
    let raf1 = 0;
    let raf2 = 0;

    const preImg = new Image();
    preImg.decoding = 'async';
    preImg.src = nextSrc;

    const commitDecodedSlide = (resolvedSrc) => {
      if (cancelled || reqId !== decodeReqRef.current) return;
      const nextKey = ++slotSeqRef.current;
      setBuffer((prev) => {
        if (prev.slots[prev.front] === resolvedSrc && prev.ready[prev.front]) {
          return prev;
        }

        // If previous front slot never painted yet, keep the currently visible back slot steady
        if (!prev.ready[prev.front]) {
          const visibleBack = prev.front === 0 ? 1 : 0;
          if (prev.slots[visibleBack] === resolvedSrc && prev.ready[visibleBack]) {
            const nextSlots = [...prev.slots];
            const nextReady = [...prev.ready];
            nextSlots[prev.front] = '';
            nextReady[prev.front] = false;
            return {
              front: visibleBack,
              slots: nextSlots,
              ready: nextReady,
              keys: prev.keys
            };
          }
          if (prev.slots[visibleBack]) {
            const nextSlots = [...prev.slots];
            const nextReady = [...prev.ready];
            const nextKeys = [...prev.keys];
            nextSlots[prev.front] = resolvedSrc;
            nextReady[prev.front] = false;
            nextKeys[prev.front] = nextKey;
            return {
              front: prev.front,
              slots: nextSlots,
              ready: nextReady,
              keys: nextKeys
            };
          }
        }

        const nextFront = prev.front === 0 ? 1 : 0;
        const nextSlots = [...prev.slots];
        const nextReady = [...prev.ready];
        const nextKeys = [...prev.keys];
        nextSlots[nextFront] = resolvedSrc;
        nextReady[nextFront] = false;
        nextKeys[nextFront] = nextKey;
        return {
          front: nextFront,
          slots: nextSlots,
          ready: nextReady,
          keys: nextKeys
        };
      });
    };

    // Double-RAF guarantees initial opacity:0 frame is flushed before triggering simultaneous front/back crossfade
    const revealFront = () => {
      if (cancelled || reqId !== decodeReqRef.current) return;
      raf1 = requestAnimationFrame(() => {
        raf2 = requestAnimationFrame(() => {
          if (cancelled || reqId !== decodeReqRef.current) return;
          setBuffer((prev) => {
            if (prev.ready[prev.front]) return prev;
            const nextReady = [...prev.ready];
            nextReady[prev.front] = true;
            return { ...prev, ready: nextReady };
          });
        });
      });
    };

    const onReady = (srcToUse) => {
      commitDecodedSlide(srcToUse);
      revealFront();
    };

    if (typeof preImg.decode === 'function') {
      preImg
        .decode()
        .then(() => onReady(nextSrc))
        .catch(() => {
          onReady(
            preImg.complete && preImg.naturalWidth > 0
              ? nextSrc
              : ASSETS.era.hac_rua
          );
        });
    } else if (preImg.complete) {
      onReady(nextSrc);
    } else {
      preImg.onload = () => onReady(nextSrc);
      preImg.onerror = () => onReady(ASSETS.era.hac_rua);
    }

    return () => {
      cancelled = true;
      if (raf1) cancelAnimationFrame(raf1);
      if (raf2) cancelAnimationFrame(raf2);
    };
  }, [activeIdx]);

  const frontSlot = buffer.front;
  const frontReady = buffer.ready[frontSlot];
  const backSlot = frontSlot === 0 ? 1 : 0;
  const hasBackImage = Boolean(buffer.slots[backSlot]);

  // Guaranteed fallback cleanup so outgoing back-buffer image is always unmounted even if transitionend is skipped
  useEffect(() => {
    if (!frontReady || !hasBackImage) return;
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    const timer = window.setTimeout(() => {
      setBuffer((prev) => {
        if (prev.front !== frontSlot || !prev.ready[frontSlot]) return prev;
        const bIdx = prev.front === 0 ? 1 : 0;
        if (!prev.slots[bIdx]) return prev;
        const nextSlots = [...prev.slots];
        const nextReady = [...prev.ready];
        nextSlots[bIdx] = '';
        nextReady[bIdx] = false;
        return { ...prev, slots: nextSlots, ready: nextReady };
      });
    }, reduced ? 0 : BACK_CLEANUP_MS);

    return () => window.clearTimeout(timer);
  }, [frontSlot, frontReady, hasBackImage]);

  // Release back-buffer image URL once front crossfade settles so strictly 1 full photo stays in memory
  function handleLayerTransitionEnd(slotIdx, e) {
    if (e.target !== e.currentTarget || e.propertyName !== 'opacity') return;
    setBuffer((prev) => {
      if (slotIdx !== prev.front || !prev.ready[prev.front]) return prev;
      const bIdx = prev.front === 0 ? 1 : 0;
      if (!prev.slots[bIdx]) return prev;
      const nextSlots = [...prev.slots];
      const nextReady = [...prev.ready];
      nextSlots[bIdx] = '';
      nextReady[bIdx] = false;
      return { ...prev, slots: nextSlots, ready: nextReady };
    });
  }

  const slideDurationMs = isManualHold
    ? AUTO_SLIDE_MS + MANUAL_BONUS_MS
    : AUTO_SLIDE_MS;

  // Auto-advance: 5s default, or 15s (+10s) after manual input; disabled completely when in fullscreen mode
  useEffect(() => {
    if (total <= 1 || isPaused || isFullscreen || !isInView || !isDocVisible) return;
    const timer = window.setTimeout(() => {
      goToSlide(activeIdx + 1, false);
    }, slideDurationMs);

    return () => window.clearTimeout(timer);
  }, [
    activeIdx,
    timerCycle,
    slideDurationMs,
    total,
    isPaused,
    isFullscreen,
    isInView,
    isDocVisible,
    goToSlide
  ]);

  // Keyboard navigation when Gallery is active or in fullscreen mode
  useEffect(() => {
    if ((!isActiveSection && !isFullscreen) || isPaused) return;
    function onKeyDown(e) {
      const tag = e.target?.tagName;
      if (
        tag === 'INPUT' ||
        tag === 'TEXTAREA' ||
        tag === 'SELECT' ||
        e.target?.isContentEditable
      ) {
        return;
      }
      if (e.key === 'Escape' && isFullscreen) {
        e.preventDefault();
        exitFullscreen();
        return;
      }
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        goToSlide(activeIdx + 1, true);
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        goToSlide(activeIdx - 1, true);
      }
    }
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isActiveSection, isFullscreen, isPaused, activeIdx, goToSlide, exitFullscreen]);

  const refreshThumbStride = useCallback(() => {
    const strip = stripRef.current;
    if (!strip) return;
    const styles = window.getComputedStyle(strip);
    const thumbW = parseFloat(styles.getPropertyValue('--gth-w')) || 44;
    const gap = parseFloat(styles.getPropertyValue('--gth-gap')) || 6;
    thumbStrideRef.current = thumbW + gap;
  }, []);

  const centerActiveThumb = useCallback(
    (instant = false) => {
      const strip = stripRef.current;
      if (!strip) return;

      const maxScroll = Math.max(0, strip.scrollWidth - strip.clientWidth);
      const targetLeft = Math.min(
        maxScroll,
        Math.max(0, Math.round(activeIdx * thumbStrideRef.current))
      );
      const startLeft = strip.scrollLeft;
      const dist = targetLeft - startLeft;

      cancelStripGlide();
      if (Math.abs(dist) < 1) return;

      if (
        instant ||
        window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
      ) {
        strip.scrollLeft = targetLeft;
        return;
      }

      const t0 = performance.now();
      function step(now) {
        const p = Math.min(1, (now - t0) / STRIP_GLIDE_MS);
        strip.scrollLeft = startLeft + dist * easeOutCubic(p);
        if (p < 1) {
          stripAnimRef.current = requestAnimationFrame(step);
        } else {
          strip.scrollLeft = targetLeft;
          stripAnimRef.current = 0;
        }
      }
      stripAnimRef.current = requestAnimationFrame(step);
    },
    [activeIdx, cancelStripGlide]
  );

  // Smooth RAF horizontal centering inside .gstrip on slide change
  useEffect(() => {
    centerActiveThumb(false);
    return cancelStripGlide;
  }, [centerActiveThumb, cancelStripGlide]);

  // Refresh cached thumbnail stride & re-align immediately when toggling fullscreen or resizing viewport
  useEffect(() => {
    refreshThumbStride();
    const raf = requestAnimationFrame(() => {
      refreshThumbStride();
      centerActiveThumb(true);
    });
    function onResize() {
      refreshThumbStride();
      centerActiveThumb(true);
    }
    window.addEventListener('resize', onResize, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', onResize);
    };
  }, [isFullscreen, refreshThumbStride, centerActiveThumb]);

  const handleStripPointerDown = useCallback(() => {
    cancelStripGlide();
    if (!isFullscreen) {
      setIsManualHold(true);
      setTimerCycle((c) => c + 1);
    }
  }, [cancelStripGlide, isFullscreen]);

  const handleStripWheel = useCallback(() => {
    cancelStripGlide();
    if (isFullscreen) return;
    const now = performance.now();
    if (now - lastWheelBoostRef.current > 400) {
      lastWheelBoostRef.current = now;
      setIsManualHold(true);
      setTimerCycle((c) => c + 1);
    }
  }, [cancelStripGlide, isFullscreen]);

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
      setStripCenterIdx((prev) => (prev === approxIdx ? prev : approxIdx));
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
      goToSlide(dx < 0 ? activeIdx + 1 : activeIdx - 1, true);
    }
    if (swipeTimerRef.current) clearTimeout(swipeTimerRef.current);
    swipeTimerRef.current = window.setTimeout(() => {
      swipeRef.current.moved = false;
      swipeTimerRef.current = 0;
    }, 60);
  }

  function handleStageClick() {
    if (isFullscreen || swipeRef.current.moved || !onOpenModal || !activeItem) return;
    setIsManualHold(true);
    setTimerCycle((c) => c + 1);
    const isFestPhoto = activeItem.category === 'fest26';
    const subText = activeItem.subtitle ? activeItem.subtitle[lang] : '';
    onOpenModal({
      image: activeItem.image,
      images: activeItem.images || [activeItem.image],
      initialIndex: activeItem.initialIndex || 0,
      badge: activeItem.badge ? activeItem.badge[lang] : '',
      meta: activeItem.meta ? activeItem.meta[lang] : !isFestPhoto ? subText : '',
      title: activeItem.title[lang],
      location: isFestPhoto ? subText : '',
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
  const fsLabel = isFullscreen ? t.gal_fs_exit : t.gal_fs_enter;

  return (
    <section
      className="sec-d sec-fit"
      id="gallery"
      ref={sectionRef}
      data-expanded="false"
      data-fs={isFullscreen ? 'true' : 'false'}
    >
      <SeigaihaPattern className="sec-seigaiha-tr" variant="dark" />
      <KasumiCloud className="sec-cloud-tl" variant="light" shape="zuiun-billow" />
      <KasumiCloud className="sec-cloud-br" variant="gold" shape="suyari-c" />

      <div className="c gal-c">
        <div className="tc sec-hd-compact">
          <span className="eye l">{t.gal_eye}</span>
          <h2 className="st">{t.gal_title}</h2>
          <WaveOrnament variant="dark" />
        </div>

        <div
          className={`gviewer ${isFallbackFs ? 'is-fs' : ''}`}
          ref={viewerRef}
          role="region"
          aria-roledescription="carousel"
          aria-label={t.gal_title}
        >
          {/* Stylized Outer-Border-Only Kinpaku Corner Mounts & Rim Crests */}
          <GalleryCornerFiligree pos="is-tl" />
          <GalleryCornerFiligree pos="is-tr" />
          <GalleryCornerFiligree pos="is-bl" />
          <GalleryCornerFiligree pos="is-br" />
          <GalleryOuterCrest pos="is-top" />
          <GalleryOuterCrest pos="is-bot" />

          <div className="gviewer-shell">
          {/* Main Stage: Clean Borderless Inner Canvas + Persistent 2-Slot Decoded Crossfade */}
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

            {/* Whole-Pixel Flex-Centered Low-Opacity Frosted Metadata Pillbox */}
            <div className="gmeta-row">
              <div className="gmeta-pill">
                <strong className="gmeta-title">{activeItem.title[lang]}</strong>
                {activeItem.subtitle?.[lang] && (
                  <span className="gmeta-sub">{activeItem.subtitle[lang]}</span>
                )}
              </div>
            </div>

            {/* Top-Right Quick Close Button in Fullscreen Mode */}
            {isFullscreen && (
              <button
                type="button"
                className="gstage-fs-close"
                aria-label={t.gal_fs_exit}
                title={t.gal_fs_exit}
                onMouseDown={(e) => e.preventDefault()}
                onClick={toggleFullscreen}
              >
                ×
              </button>
            )}

            {[0, 1].map((slotIdx) => {
              const src = buffer.slots[slotIdx];
              if (!src) return null;

              const isFront = buffer.front === slotIdx;
              const isVisible = isFront && buffer.ready[slotIdx];
              const isFadingOut = !isFront && frontReady;

              return (
                <img
                  key={`gslot-${slotIdx}-${buffer.keys[slotIdx]}`}
                  src={src}
                  alt={isFront ? activeItem.title[lang] : ''}
                  aria-hidden={!isFront}
                  decoding="async"
                  className={`gstage-img ${isFront ? 'is-front' : 'is-back'} ${
                    isVisible ? 'is-vis' : ''
                  } ${isFadingOut ? 'is-out' : ''}`}
                  draggable={false}
                  onTransitionEnd={(e) => handleLayerTransitionEnd(slotIdx, e)}
                  onError={(e) => {
                    e.currentTarget.onerror = null;
                    e.currentTarget.src = ASSETS.era.hac_rua;
                  }}
                />
              );
            })}

            {/* Shared Medallion Navigation Arrows with Simplified Fantasy Chevron */}
            <button
              type="button"
              className="gstage-nav is-prev"
              aria-label={t.gal_prev}
              onMouseDown={(e) => e.preventDefault()}
              onClick={(e) => {
                e.stopPropagation();
                goToSlide(activeIdx - 1, true);
              }}
            >
              <FantasyMedallionArrow direction="left" />
            </button>
            <button
              type="button"
              className="gstage-nav is-next"
              aria-label={t.gal_next}
              onMouseDown={(e) => e.preventDefault()}
              onClick={(e) => {
                e.stopPropagation();
                goToSlide(activeIdx + 1, true);
              }}
            >
              <FantasyMedallionArrow direction="right" />
            </button>

            {/* View in Full Screen / Exit Full Screen Pill Button */}
            <button
              type="button"
              className={`gstage-fs ${isFullscreen ? 'is-active' : ''}`}
              aria-label={fsLabel}
              aria-pressed={isFullscreen}
              title={fsLabel}
              onMouseDown={(e) => e.preventDefault()}
              onClick={toggleFullscreen}
            >
              <FullscreenGlyph isExit={isFullscreen} />
              <span className="gstage-fs-lbl">{fsLabel}</span>
            </button>

            {/* Simplified Low-Opacity Counter Pillbox */}
            <span className="gstage-cnt" aria-live="off">
              {formattedIdx} <span className="gstage-cnt-sep">/</span> {formattedTotal}
            </span>
          </div>

          {/* Bottom Continuous Filmstrip Scrubber: Kept Active in Fullscreen, Zero Auto-Glide in Fullscreen */}
          <div className="gstrip-wrap">
            {!isPaused && !isFullscreen && isInView && isDocVisible && (
              <span
                key={`prog-${activeIdx}-${timerCycle}`}
                className="gstrip-prog"
                style={{ '--gprog-dur': `${slideDurationMs}ms` }}
                aria-hidden="true"
              />
            )}
            <div
              className="gstrip"
              ref={stripRef}
              role="tablist"
              onWheel={handleStripWheel}
              onPointerDown={handleStripPointerDown}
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
                    onClick={() => goToSlide(idx, true)}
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
      </div>
    </section>
  );
});
