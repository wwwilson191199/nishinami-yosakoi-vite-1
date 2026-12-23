import { memo, useState, useEffect } from 'react';
import { ASSETS } from '../data/assets';

export default memo(function Navbar({ lang, setLang, t, activeSection, onNavigate }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    if (!mobileOpen) return;
    function onKeyDown(e) {
      if (e.key === 'Escape') setMobileOpen(false);
    }
    function onResize() {
      if (window.innerWidth > 960) setMobileOpen(false);
    }
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('resize', onResize, { passive: true });
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('resize', onResize);
    };
  }, [mobileOpen]);

  const navItems = [
    { id: 'about', href: '#about', label: t.nav_about },
    { id: 'repertoire', href: '#repertoire', label: t.nav_rep },
    { id: 'festivals', href: '#festivals', label: t.nav_fest },
    { id: 'gallery', href: '#gallery', label: t.nav_gallery },
    { id: 'booking', href: '#booking', label: t.nav_book }
  ];

  function handleNavClick(e, targetId) {
    setMobileOpen(false);
    if (onNavigate) {
      e.preventDefault();
      onNavigate(targetId);
    }
  }

  return (
    <>
      <header className="nav">
        <div className="c nav-in">
          <a
            href="#hero"
            className="brand"
            onClick={(e) => handleNavClick(e, 'hero')}
          >
            <span className="crest">
              <img src={ASSETS.crest} alt="Nishinami Crest" />
            </span>
            <span>
              <span className="bn">NISHINAMI</span>
              <span className="bj">西波 よさこい チーム</span>
            </span>
          </a>

          <ul className="nl">
            {navItems.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className={activeSection === item.id ? 'act' : ''}
                  onClick={(e) => handleNavClick(e, item.id)}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="nav-r">
            <div
              className={`lang-sw ${lang === 'vi' ? 'is-vi' : 'is-en'}`}
              role="group"
              aria-label="Language switcher"
            >
              <span className="lang-sw-thumb" aria-hidden="true" />
              <button
                type="button"
                className={lang === 'en' ? 'on' : ''}
                onClick={() => setLang('en')}
              >
                EN
              </button>
              <button
                type="button"
                className={lang === 'vi' ? 'on' : ''}
                onClick={() => setLang('vi')}
              >
                VI
              </button>
            </div>

            <a
              href="#booking"
              className="btn btn-g btn-sm nav-cta"
              onClick={(e) => handleNavClick(e, 'booking')}
            >
              {t.nav_cta}
            </a>

            <button
              type="button"
              className="mtog"
              aria-label="Menu"
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen((prev) => !prev)}
            >
              {mobileOpen ? '✕' : '☰'}
            </button>
          </div>
        </div>
      </header>

      <nav className={`mmenu ${mobileOpen ? 'open' : ''}`}>
        {navItems.map((item) => (
          <a
            key={item.href}
            href={item.href}
            onClick={(e) => handleNavClick(e, item.id)}
          >
            {item.label}
          </a>
        ))}
      </nav>
    </>
  );
});
