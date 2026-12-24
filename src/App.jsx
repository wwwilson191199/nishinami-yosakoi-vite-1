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

const SECTION_IDS = ['hero', 'about', 'repertoire', 'festivals', 'gallery', 'booking'];
const DOT_SECTIONS = [
  { id: 'hero', key: 'Hero' },
  { id: 'about', key: 'nav_about' },
  { id: 'repertoire', key: 'nav_rep' },
  { id: 'festivals', key: 'nav_fest' },
  { id: 'gallery', key: 'nav_gallery' },
  { id: 'booking', key: 'nav_book' }
];

const NAV_HEIGHT = 72;

export default function App() {
  const [lang, setLang] = useState(() => {
    try {
      localStorage.removeItem('nishinami_lang');
      return localStorage.getItem('nishinami_lang_v17') || 'vi';
    } catch {
      return 'vi';
    }
  });

  const [modalItem, setModalItem] = useState(null);
  const [toastMsg, setToastMsg] = useState('');
  const [activeSection, setActiveSection] = useState('hero');

  const t = I18N[lang] || I18N.vi;

  useEffect(() => {
    document.documentElement.lang = lang;
    try {
      localStorage.setItem('nishinami_lang_v17', lang);
    } catch {
      // ignore storage restrictions
    }
  }, [lang]);

  const toastTimerRef = useRef(0);
  const closeModal = useCallback(() => setModalItem(null), []);

  const showToast = useCallback((msg) => {
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    setToastMsg(msg);
    toastTimerRef.current = window.setTimeout(() => {
      setToastMsg('');
      toastTimerRef.current = 0;
    }, 3200);
  }, []);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    };
  }, []);

  // Zero-thrash active section tracker: caches section Y offsets on resize/layout change
  useEffect(() => {
    const readOffsets = () =>
      SECTION_IDS.map((id) => {
        const el = document.getElementById(id);
        if (!el) return null;
        const topY = id === 'hero' ? 0 : Math.max(0, Math.round(el.getBoundingClientRect().top + window.scrollY - NAV_HEIGHT));
        return { id, topY };
      }).filter(Boolean);

    let cachedMetrics = readOffsets();
    let scrollRaf = 0;
    let resizeRaf = 0;

    function updateActive() {
      scrollRaf = 0;
      const probeY = window.scrollY + window.innerHeight * 0.34;
      let current = 'hero';
      for (const m of cachedMetrics) {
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
        cachedMetrics = readOffsets();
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
  }, []);

  // First-time scroll reveal observer + off-screen wave animation pauser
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
            revealObs.unobserve(el);
            const tid = window.setTimeout(() => {
              el.classList.add('is-settled');
            }, 1400);
            settleTimers.push(tid);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -32px 0px' }
    );
    revealTargets.forEach((el) => revealObs.observe(el));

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

  return (
    <>
      <Navbar
        lang={lang}
        setLang={setLang}
        t={t}
        activeSection={activeSection}
      />

      <aside className="side-nav-dock" aria-label="Section navigation">
        <nav className="sec-dots">
          {DOT_SECTIONS.map((sec) => {
            const label = sec.id === 'hero' ? 'Nishinami' : t[sec.key];
            const isAct = activeSection === sec.id;
            return (
              <a
                key={sec.id}
                href={`#${sec.id}`}
                className={`sec-dot ${isAct ? 'act' : ''}`}
                aria-label={label}
                aria-current={isAct ? 'true' : undefined}
                title={label}
              >
                <span className="sec-dot-lbl">{label}</span>
                <span className="sec-dot-gem" aria-hidden="true" />
              </a>
            );
          })}
        </nav>
      </aside>

      <main>
        <Hero t={t} />

        <About t={t} />

        <WaveDivider bg="#050b1f" fill="#f4f9ff" />

        <Repertoire lang={lang} t={t} onOpenModal={setModalItem} />

        <WaveDivider bg="#e7f2ff" fill="#050b1f" />

        <Festivals lang={lang} t={t} onOpenModal={setModalItem} />

        <Gallery
          lang={lang}
          t={t}
          onOpenModal={setModalItem}
          isPaused={Boolean(modalItem)}
          isActiveSection={activeSection === 'gallery'}
        />

        <Booking lang={lang} t={t} showToast={showToast} />
      </main>

      <Footer t={t} />

      <Modal item={modalItem} onClose={closeModal} t={t} />

      <div className={`toast ${toastMsg ? 'show' : ''}`} role="status" aria-live="polite">
        {toastMsg}
      </div>
    </>
  );
}
