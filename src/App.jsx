import { useState, useEffect, useCallback, useRef } from 'react';
import { I18N } from './data/i18n';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Gallery from './components/Gallery';
import Repertoire from './components/Repertoire';
import Festivals from './components/Festivals';
import Booking from './components/Booking';
import Footer from './components/Footer';
import Modal from './components/Modal';
import WaveDivider from './components/WaveDivider';

const SECTION_IDS = ['hero', 'about', 'repertoire', 'festivals', 'gallery', 'booking', 'footer'];
const DOT_SECTIONS = [
  { id: 'hero', key: 'Hero' },
  { id: 'about', key: 'nav_about' },
  { id: 'repertoire', key: 'nav_rep' },
  { id: 'festivals', key: 'nav_fest' },
  { id: 'gallery', key: 'nav_gallery' },
  { id: 'booking', key: 'nav_book' }
];

const NAV_HEIGHT = 72;
const GLIDE_DURATION_MS = 1080;

function easeInOutCubic(t) {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

export default function App() {
  const [lang, setLang] = useState(() => {
    try {
      localStorage.removeItem('nishinami_lang');
      return localStorage.getItem('nishinami_lang_v17') || 'vi';
    } catch {
      return 'vi';
    }
  });

  // Scroll mode: 'free' (default native free scroll) or 'snap' (alternate smooth 1-scroll section glide)
  const [scrollMode, setScrollMode] = useState(() => {
    try {
      localStorage.removeItem('nishinami_scroll_mode');
      return localStorage.getItem('nishinami_scroll_mode_v9') || 'free';
    } catch {
      return 'free';
    }
  });

  const [modalItem, setModalItem] = useState(null);
  const [toastMsg, setToastMsg] = useState('');
  const [activeSection, setActiveSection] = useState('hero');

  const animRef = useRef({
    rafId: 0,
    isGliding: false,
    lastTriggerTime: 0,
    lastWheelTime: 0,
    prevAbsDelta: 0
  });

  const t = I18N[lang] || I18N.vi;
  const isSnapLocked = scrollMode === 'snap';

  useEffect(() => {
    document.documentElement.lang = lang;
    try {
      localStorage.setItem('nishinami_lang_v17', lang);
    } catch {
      // ignore storage restrictions
    }
  }, [lang]);

  useEffect(() => {
    try {
      localStorage.setItem('nishinami_scroll_mode_v9', scrollMode);
    } catch {
      // ignore storage restrictions
    }
  }, [scrollMode]);

  const toastTimerRef = useRef(0);
  const closeModal = useCallback(() => setModalItem(null), []);

  const showToast = useCallback((msg) => {
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    setToastMsg(msg);
    toastTimerRef.current = window.setTimeout(() => {
      setToastMsg('');
      toastTimerRef.current = 0;
    }, 2800);
  }, []);

  function toggleScrollMode() {
    if (animRef.current.rafId) {
      cancelAnimationFrame(animRef.current.rafId);
      animRef.current.rafId = 0;
      animRef.current.isGliding = false;
    }
    const nextMode = isSnapLocked ? 'free' : 'snap';
    setScrollMode(nextMode);
    showToast(nextMode === 'snap' ? t.sc_toast_snap : t.sc_toast_free);
  }

  // Compute exact top & bottom scroll coordinates + whether user clicked "Show More" on that section
  const getSectionMetrics = useCallback(() => {
    const winH = window.innerHeight;
    const maxScroll = Math.max(0, document.documentElement.scrollHeight - winH);
    const list = [];

    for (const id of SECTION_IDS) {
      const el = document.getElementById(id);
      if (!el) continue;
      const rect = el.getBoundingClientRect();
      const absTop = rect.top + window.scrollY;
      const absBottom = absTop + el.offsetHeight;
      const isUserExpanded = el.getAttribute('data-expanded') === 'true';

      const topY =
        id === 'hero'
          ? 0
          : id === 'footer'
          ? maxScroll
          : Math.min(maxScroll, Math.max(0, Math.round(absTop - NAV_HEIGHT + 2)));
      const endY =
        id === 'footer'
          ? maxScroll
          : Math.min(maxScroll, Math.max(topY, Math.round(absBottom - winH)));

      list.push({ id, topY, endY, isUserExpanded });
    }
    return list;
  }, []);

  const glideToY = useCallback((targetY) => {
    const maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
    const clampedTarget = Math.min(maxScroll, Math.max(0, Math.round(targetY)));
    const startY = window.scrollY;
    const distance = clampedTarget - startY;

    if (Math.abs(distance) < 3) {
      animRef.current.isGliding = false;
      return;
    }

    if (animRef.current.rafId) {
      cancelAnimationFrame(animRef.current.rafId);
    }

    animRef.current.isGliding = true;
    animRef.current.lastTriggerTime = performance.now();
    const startTime = performance.now();

    function step(now) {
      const elapsed = now - startTime;
      const progress = Math.min(1, elapsed / GLIDE_DURATION_MS);
      const eased = easeInOutCubic(progress);
      window.scrollTo(0, startY + distance * eased);

      if (progress < 1) {
        animRef.current.rafId = requestAnimationFrame(step);
      } else {
        window.scrollTo(0, clampedTarget);
        animRef.current.isGliding = false;
        animRef.current.rafId = 0;
      }
    }

    animRef.current.rafId = requestAnimationFrame(step);
  }, []);

  const glideToSection = useCallback(
    (sectionId) => {
      const metrics = getSectionMetrics();
      const match = metrics.find((m) => m.id === sectionId);
      if (match) {
        setActiveSection(sectionId === 'footer' ? 'booking' : sectionId);
        glideToY(match.topY);
      }
    },
    [getSectionMetrics, glideToY]
  );

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
      if (animRef.current.rafId) cancelAnimationFrame(animRef.current.rafId);
    };
  }, []);

  // Zero-thrash active section tracker: caches section Y offsets (RAF-batched on resize/layout change)
  // and throttles scroll reads to at most once per animation frame
  useEffect(() => {
    let cachedMetrics = getSectionMetrics();
    let scrollRaf = 0;
    let resizeRaf = 0;

    function updateActive() {
      scrollRaf = 0;
      const probeY = window.scrollY + window.innerHeight * 0.34;
      let current = 'hero';
      for (const m of cachedMetrics) {
        if (m.id === 'footer') continue;
        if (m.topY <= probeY) {
          current = m.id;
        }
      }
      setActiveSection((prev) => (prev === current ? prev : current));
    }

    function scheduleCacheRefresh() {
      if (resizeRaf) return;
      resizeRaf = requestAnimationFrame(() => {
        resizeRaf = 0;
        cachedMetrics = getSectionMetrics();
        updateActive();
      });
    }

    function onScroll() {
      if (!scrollRaf) {
        scrollRaf = requestAnimationFrame(updateActive);
      }
    }

    updateActive();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', scheduleCacheRefresh, { passive: true });

    let ro = null;
    if ('ResizeObserver' in window) {
      ro = new ResizeObserver(scheduleCacheRefresh);
      ro.observe(document.body);
    }

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', scheduleCacheRefresh);
      if (scrollRaf) cancelAnimationFrame(scrollRaf);
      if (resizeRaf) cancelAnimationFrame(resizeRaf);
      if (ro) ro.disconnect();
    };
  }, [getSectionMetrics]);

  // First-time scroll reveal observer + off-screen continuous SVG animation pauser
  useEffect(() => {
    const revealTargets = document.querySelectorAll('main > section:not(#hero):not(#about), #about .ab-stage, footer');
    const settleTimers = [];

    if (!('IntersectionObserver' in window)) {
      revealTargets.forEach((el) => {
        el.classList.add('is-inview', 'is-settled');
      });
      return;
    }

    const revealObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const el = entry.target;
            el.classList.add('is-inview');
            revealObs.unobserve(el); // Strictly once on first scroll arrival
            const tid = window.setTimeout(() => {
              el.classList.add('is-settled');
            }, 2200);
            settleTimers.push(tid);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -36px 0px' }
    );
    revealTargets.forEach((el) => revealObs.observe(el));

    // Pause continuous decorative SVG wave/cloud animations whenever off-screen
    const animScopes = document.querySelectorAll('main > section, .wave');
    const liveObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          entry.target.classList.toggle('is-live', entry.isIntersecting);
        });
      },
      { rootMargin: '120px 0px 120px 0px' }
    );
    animScopes.forEach((el) => liveObs.observe(el));

    return () => {
      revealObs.disconnect();
      liveObs.disconnect();
      settleTimers.forEach((tid) => clearTimeout(tid));
    };
  }, []);

  // Smooth anchor jumps (#hero, #about, #repertoire, #booking, etc.) in both modes
  useEffect(() => {
    function handleAnchorClick(e) {
      const anchor = e.target.closest('a[href^="#"]');
      if (!anchor) return;
      const hash = anchor.getAttribute('href');
      if (!hash || hash.length < 2) return;
      const targetId = hash.slice(1);
      if (SECTION_IDS.includes(targetId)) {
        e.preventDefault();
        glideToSection(targetId);
      }
    }
    document.addEventListener('click', handleAnchorClick);
    return () => document.removeEventListener('click', handleAnchorClick);
  }, [glideToSection]);

  // Seamless 1-Scroll = 1-Section Lock (active only when scrollMode === 'snap')
  useEffect(() => {
    if (!isSnapLocked) return;

    function stepSection(direction) {
      const metrics = getSectionMetrics();
      if (!metrics.length) return;

      const currY = window.scrollY;
      const winH = window.innerHeight;

      // Locate current owning section
      let currIdx = 0;
      for (let i = 0; i < metrics.length; i++) {
        if (metrics[i].topY <= currY + 48) {
          currIdx = i;
        }
      }

      const currSec = metrics[currIdx];

      if (direction > 0) {
        // Only pan within a section if the user explicitly clicked "Show More" to expand it!
        // Otherwise, 1 scroll ALWAYS moves cleanly to the very next section.
        if (currSec.isUserExpanded && currSec.endY - currY > 80) {
          const stride = Math.round(winH * 0.82);
          glideToY(Math.min(currSec.endY, currY + stride));
        } else if (currIdx + 1 < metrics.length) {
          const nextSec = metrics[currIdx + 1];
          if (nextSec.id !== 'footer') setActiveSection(nextSec.id);
          glideToY(nextSec.topY);
        }
      } else {
        if (currSec.isUserExpanded && currY - currSec.topY > 80) {
          const stride = Math.round(winH * 0.82);
          glideToY(Math.max(currSec.topY, currY - stride));
        } else if (currIdx - 1 >= 0) {
          const prevSec = metrics[currIdx - 1];
          setActiveSection(prevSec.id);
          glideToY(prevSec.topY);
        }
      }
    }

    function onWheel(e) {
      if (
        modalItem ||
        document.fullscreenElement ||
        document.webkitFullscreenElement ||
        document.body.classList.contains('is-gallery-fs') ||
        e.ctrlKey ||
        e.metaKey ||
        window.innerWidth <= 820
      ) {
        return;
      }

      // Allow horizontal wheel/trackpad swipe on the horizontal Festivals timeline
      if (Math.abs(e.deltaX) > Math.abs(e.deltaY) || e.shiftKey) return;

      if (e.target?.closest?.('.rvp-pop, .gstrip')) return;

      const tag = e.target?.tagName;
      if (tag === 'TEXTAREA') {
        const ta = e.target;
        if (ta.scrollHeight > ta.clientHeight) return;
      }

      e.preventDefault();

      const now = performance.now();
      const absDelta = Math.abs(e.deltaY);
      const st = animRef.current;
      const gapSinceLastWheel = now - st.lastWheelTime;
      const isAccelerating = absDelta > st.prevAbsDelta + 14;
      const isDiscreteWheel = e.deltaMode === 1 || absDelta >= 75;

      st.lastWheelTime = now;
      st.prevAbsDelta = absDelta;

      if (absDelta < 6) return;
      if (st.isGliding) return;

      const sinceTrigger = now - st.lastTriggerTime;
      if (
        sinceTrigger < GLIDE_DURATION_MS + 90 &&
        gapSinceLastWheel < 130 &&
        !isAccelerating &&
        !(isDiscreteWheel && sinceTrigger > 540)
      ) {
        return;
      }

      stepSection(e.deltaY > 0 ? 1 : -1);
    }

    function onKeyDown(e) {
      if (
        modalItem ||
        document.fullscreenElement ||
        document.webkitFullscreenElement ||
        document.body.classList.contains('is-gallery-fs') ||
        document.querySelector('.rvp-pop') ||
        window.innerWidth <= 820
      ) {
        return;
      }
      const tag = e.target?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || e.target?.isContentEditable) {
        return;
      }
      if (e.key === 'PageDown' || e.key === 'ArrowDown') {
        e.preventDefault();
        if (!animRef.current.isGliding) stepSection(1);
      } else if (e.key === 'PageUp' || e.key === 'ArrowUp') {
        e.preventDefault();
        if (!animRef.current.isGliding) stepSection(-1);
      }
    }

    window.addEventListener('wheel', onWheel, { passive: false });
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('wheel', onWheel);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isSnapLocked, modalItem, getSectionMetrics, glideToY]);

  return (
    <>
      <Navbar
        lang={lang}
        setLang={setLang}
        t={t}
        activeSection={activeSection}
        onNavigate={glideToSection}
      />

      {/* Right-Side Navigation Dock + Scroll Lock / Free Scroll Switch Button Beneath It */}
      <aside className="side-nav-dock" aria-label="Section navigation and scroll mode">
        <div className="sec-dots">
          {DOT_SECTIONS.map((sec) => {
            const label = sec.id === 'hero' ? 'Nishinami' : t[sec.key];
            const isAct = activeSection === sec.id;
            return (
              <button
                key={sec.id}
                type="button"
                className={`sec-dot ${isAct ? 'act' : ''}`}
                onClick={() => glideToSection(sec.id)}
                aria-label={label}
                title={label}
              >
                <span className="sec-dot-lbl">{label}</span>
                <span className="sec-dot-gem" aria-hidden="true" />
              </button>
            );
          })}
        </div>

        {/* Switch Button Beneath Right-Side Nav Bar: Smooth Scroll Lock <-> Free Scroll */}
        <button
          type="button"
          className={`scroll-mode-btn ${isSnapLocked ? 'is-snap' : 'is-free'}`}
          onClick={toggleScrollMode}
          aria-pressed={isSnapLocked}
          aria-label={isSnapLocked ? t.sc_snap_tip : t.sc_free_tip}
          title={isSnapLocked ? t.sc_snap_tip : t.sc_free_tip}
        >
          <span className="sm-tip">{isSnapLocked ? t.sc_snap_tip : t.sc_free_tip}</span>
          <span className="sm-track" aria-hidden="true">
            <span className="sm-knob" />
          </span>
          <span className="sm-lbl">{isSnapLocked ? t.sc_snap : t.sc_free}</span>
        </button>
      </aside>

      <main>
        <Hero t={t} />

        <About t={t} />

        <WaveDivider bg="#050b1f" fill="#f4f9ff" />

        <Repertoire lang={lang} t={t} onOpenModal={setModalItem} onNavigate={glideToSection} />

        <WaveDivider bg="#e7f2ff" fill="#050b1f" />

        <Festivals lang={lang} t={t} onOpenModal={setModalItem} />

        <Gallery lang={lang} t={t} onOpenModal={setModalItem} isPaused={Boolean(modalItem)} isActiveSection={activeSection === 'gallery'} />

        <Booking lang={lang} t={t} showToast={showToast} />
      </main>

      <Footer t={t} onNavigate={glideToSection} />

      <Modal item={modalItem} onClose={closeModal} t={t} />

      <div className={`toast ${toastMsg ? 'show' : ''}`} role="status" aria-live="polite">
        {toastMsg}
      </div>
    </>
  );
}
