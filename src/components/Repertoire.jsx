import { memo, useState, useRef, useEffect, useCallback } from 'react';
import { createPortal } from 'react-dom';
import { ASSETS } from '../data/assets';
import {
  REPERTOIRE,
  isPriorityFestival,
  isMvEntry
} from '../data/repertoire';
import { parseYouTubeUrl } from './Modal';
import { handleImageFallback } from '../utils/imageFallback';

const COLLAPSED_DANCES = 3;
const PEEK_DANCES = 6;

export default memo(function Repertoire({ lang, t, onOpenModal }) {
  const [expanded, setExpanded] = useState(false);
  const [openMenuDanceId, setOpenMenuDanceId] = useState(null);
  const [activeFestId, setActiveFestId] = useState(null);
  const [activeTypeKey, setActiveTypeKey] = useState(null);
  const [popPos, setPopPos] = useState(null);

  const sectionRef = useRef(null);
  const triggerRefs = useRef({});
  const popRef = useRef(null);
  const popCloseRef = useRef(null);
  const lastMenuDanceRef = useRef(null);

  const totalDances = REPERTOIRE.length;
  const hasOverflow = totalDances > COLLAPSED_DANCES;
  const isCollapsed = hasOverflow && !expanded;
  const visibleDances = isCollapsed ? REPERTOIRE.slice(0, PEEK_DANCES) : REPERTOIRE;
  const hiddenCount = Math.max(0, totalDances - COLLAPSED_DANCES);

  const activeMenuDance = openMenuDanceId
    ? REPERTOIRE.find((d) => d.id === openMenuDanceId) || null
    : null;

  const closePopover = useCallback((restoreFocus = true) => {
    const prevId = lastMenuDanceRef.current;
    setOpenMenuDanceId(null);
    if (restoreFocus && prevId && triggerRefs.current[prevId]) {
      requestAnimationFrame(() => {
        triggerRefs.current[prevId]?.focus?.();
      });
    }
  }, []);

  const updatePopoverPosition = useCallback(() => {
    if (!openMenuDanceId) return;
    const btn = triggerRefs.current[openMenuDanceId];
    if (!btn) {
      setOpenMenuDanceId(null);
      return;
    }
    const rect = btn.getBoundingClientRect();
    if (rect.bottom < -40 || rect.top > window.innerHeight + 40) {
      setOpenMenuDanceId(null);
      return;
    }

    const vw = window.innerWidth;
    const vh = window.innerHeight;
    if (vw <= 640) {
      setPopPos({ isMobile: true });
      return;
    }

    const popW = Math.min(376, vw - 24);
    const left = Math.max(12, Math.min(vw - popW - 12, rect.right - popW));
    const spaceBelow = vh - rect.bottom - 14;
    const spaceAbove = rect.top - 84;
    const openUpward = spaceBelow < 245 && spaceAbove > spaceBelow;

    if (openUpward) {
      setPopPos({
        isMobile: false,
        openUpward: true,
        left: Math.round(left),
        bottom: Math.round(vh - rect.top + 8),
        width: Math.round(popW),
        maxHeight: Math.max(210, Math.min(430, Math.round(spaceAbove - 8)))
      });
    } else {
      setPopPos({
        isMobile: false,
        openUpward: false,
        left: Math.round(left),
        top: Math.round(rect.bottom + 8),
        width: Math.round(popW),
        maxHeight: Math.max(210, Math.min(430, Math.round(spaceBelow - 6)))
      });
    }
  }, [openMenuDanceId]);

  useEffect(() => {
    if (!openMenuDanceId) return;
    lastMenuDanceRef.current = openMenuDanceId;
    updatePopoverPosition();

    const focusRaf = requestAnimationFrame(() => {
      popCloseRef.current?.focus?.();
    });

    let rafId = 0;
    function schedulePos() {
      if (rafId) return;
      rafId = requestAnimationFrame(() => {
        rafId = 0;
        updatePopoverPosition();
      });
    }

    function onPointerDown(e) {
      const popEl = popRef.current;
      const btnEl = triggerRefs.current[openMenuDanceId];
      if (popEl?.contains(e.target) || btnEl?.contains(e.target)) return;
      setOpenMenuDanceId(null);
    }

    function onKeyDown(e) {
      if (e.key === 'Escape') {
        e.preventDefault();
        closePopover(true);
        return;
      }
      if (e.key === 'Tab' && popRef.current) {
        const focusables = popRef.current.querySelectorAll(
          'button:not(:disabled), [href], [tabindex]:not([tabindex="-1"])'
        );
        if (!focusables.length) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    }

    window.addEventListener('scroll', schedulePos, { passive: true });
    window.addEventListener('resize', schedulePos, { passive: true });
    document.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('keydown', onKeyDown);

    return () => {
      cancelAnimationFrame(focusRaf);
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', schedulePos);
      window.removeEventListener('resize', schedulePos);
      document.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [openMenuDanceId, updatePopoverPosition, closePopover]);

  function handleCollapse() {
    setOpenMenuDanceId(null);
    setExpanded(false);
    requestAnimationFrame(() => {
      const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
      sectionRef.current?.scrollIntoView({
        behavior: reduced ? 'auto' : 'smooth',
        block: 'start'
      });
    });
  }

  function handleToggleVideoMenu(e, dance) {
    e.stopPropagation();
    if (openMenuDanceId === dance.id) {
      closePopover(true);
      return;
    }
    setOpenMenuDanceId(dance.id);
    setActiveFestId(null);
    setActiveTypeKey(null);
  }

  function toggleFestivalNode(fest) {
    setActiveFestId((prev) => {
      if (prev === fest.id) {
        setActiveTypeKey(null);
        return null;
      }
      if (fest.isMv && fest.groups?.length === 1) {
        setActiveTypeKey(`${fest.id}__${fest.groups[0].type}`);
      } else {
        setActiveTypeKey(null);
      }
      return fest.id;
    });
  }

  function toggleTypeNode(festId, type) {
    const key = `${festId}__${type}`;
    setActiveTypeKey((prev) => (prev === key ? null : key));
  }

  function getGroupTypeLabel(type) {
    if (type === 'mv') return t.rep_v_mv;
    if (type === 'parade') return t.rep_v_parade;
    return t.rep_v_stage;
  }

  function handleSelectPerformanceTurn(dance, fest, grp, turnItem) {
    const imgs = dance.images?.length ? dance.images : [dance.image];
    const parsed = parseYouTubeUrl(turnItem.url);
    const typeLabel = getGroupTypeLabel(grp.type);
    setOpenMenuDanceId(null);

    if (parsed && onOpenModal) {
      onOpenModal({
        videoMode: true,
        videoId: parsed.videoId,
        startSeconds: parsed.startSeconds,
        image: imgs[0],
        images: imgs,
        initialIndex: 0,
        badge: `${dance.year} · ${typeLabel}`,
        meta: turnItem.turn[lang],
        title: `${dance.title[lang]} — ${fest.festival[lang]}`,
        description: dance.description[lang],
        link: turnItem.url
      });
    } else if (turnItem.url) {
      window.open(turnItem.url, '_blank', 'noopener,noreferrer');
    }
  }

  function handleSingleWatchClick(e, dance) {
    e.stopPropagation();
    const parsed = parseYouTubeUrl(dance.link);
    if (parsed && onOpenModal) {
      const imgs = dance.images?.length ? dance.images : [dance.image];
      onOpenModal({
        videoMode: true,
        videoId: parsed.videoId,
        startSeconds: parsed.startSeconds,
        image: imgs[0],
        images: imgs,
        initialIndex: 0,
        badge: `${dance.year} · ${dance.eraTag[lang]}`,
        title: dance.title[lang],
        description: dance.description[lang],
        link: dance.link
      });
    }
  }

  const sortedPerformances = activeMenuDance?.performances || [];

  return (
    <section
      className="sec-l sec-fit"
      id="repertoire"
      ref={sectionRef}
      data-expanded={expanded ? 'true' : 'false'}
    >
      <div className="c sec-z1">
        <div className="tc sec-hd-compact">
          <span className="eye d">{t.rep_eye}</span>
          <h2 className="st">{t.rep_title}</h2>
        </div>

        <div className="ewrap">
          <div className={`eclip ${isCollapsed ? 'is-collapsed' : ''}`}>
            <div className="egrid">
              {visibleDances.map((dance) => {
                const imgs = dance.images?.length ? dance.images : [dance.image];
                const videoCount = dance.totalVideos || 0;
                const hasPerfTree = videoCount > 0;
                const isMenuOpen = openMenuDanceId === dance.id;
                const isSingleYt = !hasPerfTree && Boolean(parseYouTubeUrl(dance.link));

                return (
                  <article
                    key={dance.id}
                    className={`cl ecard ${isMenuOpen ? 'is-active' : ''}`}
                    onClick={() => {
                      setOpenMenuDanceId(null);
                      onOpenModal({
                        image: imgs[0],
                        fallbackImage: dance.fallbackImage,
                        images: imgs,
                        initialIndex: 0,
                        badge: `${dance.year} · ${dance.eraTag[lang]}`,
                        title: dance.title[lang],
                        description: dance.description[lang],
                        link: dance.link
                      });
                    }}
                  >
                    <div className="eb">
                      <img
                        src={dance.thumb || ASSETS.eraThumbs?.[dance.id] || dance.image}
                        alt={dance.title[lang]}
                        loading="lazy"
                        decoding="async"
                        style={dance.imgPos ? { objectPosition: dance.imgPos } : undefined}
                        onError={(e) =>
                          handleImageFallback(
                            e,
                            dance.fallbackImage || dance.image,
                            ASSETS.aboutBg2
                          )
                        }
                      />
                      {imgs.length > 1 && (
                        <span className="eb-cnt">
                          {imgs.length} {t.f_photos}
                        </span>
                      )}
                      <div className="ebs">
                        <span className="gcat">{dance.eraTag[lang]}</span>
                        <span className="ey">{dance.year}</span>
                      </div>
                    </div>

                    <div className="ebody">
                      <h3>{dance.title[lang]}</h3>
                      <small className="esub">{dance.subtitle[lang]}</small>
                      <div className="efoot">
                        {hasPerfTree ? (
                          <button
                            type="button"
                            ref={(el) => {
                              if (el) {
                                triggerRefs.current[dance.id] = el;
                              } else {
                                delete triggerRefs.current[dance.id];
                              }
                            }}
                            className={`btn btn-p btn-sm rep-vbtn ${isMenuOpen ? 'is-open' : ''}`}
                            aria-expanded={isMenuOpen}
                            aria-haspopup="dialog"
                            onClick={(e) => handleToggleVideoMenu(e, dance)}
                          >
                            <span>▶ {t.rep_watch}</span>
                            <span className="rep-vcnt">{videoCount}</span>
                            <span className="rep-vchev" aria-hidden="true">
                              ▾
                            </span>
                          </button>
                        ) : isSingleYt ? (
                          <button
                            type="button"
                            className="btn btn-p btn-sm"
                            onClick={(e) => handleSingleWatchClick(e, dance)}
                          >
                            ▶ {t.rep_watch}
                          </button>
                        ) : (
                          <a
                            href={dance.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn btn-p btn-sm"
                            onClick={(e) => e.stopPropagation()}
                          >
                            {t.rep_watch_ext}
                          </a>
                        )}
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>

          {isCollapsed && (
            <div className="efade">
              <button
                type="button"
                className="btn btn-p gmore-btn"
                onClick={() => setExpanded(true)}
              >
                <span>
                  ✦ {t.rep_more_pre} {totalDances} {t.rep_more_post}
                </span>
                <span className="gmore-pill">+{hiddenCount}</span>
              </button>
            </div>
          )}
        </div>

        {hasOverflow && expanded && (
          <div className="tc rep-less-row">
            <button
              type="button"
              className="btn btn-od btn-sm"
              onClick={handleCollapse}
            >
              {t.rep_less}
            </button>
          </div>
        )}
      </div>

      {activeMenuDance &&
        popPos &&
        typeof document !== 'undefined' &&
        createPortal(
          <>
            {popPos.isMobile && (
              <div
                className="rvp-backdrop"
                onClick={() => closePopover(true)}
                aria-hidden="true"
              />
            )}
            <div
              ref={popRef}
              className={`rvp-pop ${popPos.isMobile ? 'is-mobile' : ''}`}
              role="dialog"
              aria-modal="true"
              aria-label={`${activeMenuDance.title[lang]} — ${t.rep_v_pick}`}
              style={
                popPos.isMobile
                  ? undefined
                  : {
                      left: `${popPos.left}px`,
                      width: `${popPos.width}px`,
                      top: popPos.openUpward ? 'auto' : `${popPos.top}px`,
                      bottom: popPos.openUpward ? `${popPos.bottom}px` : 'auto',
                      '--rvp-max-h': `${popPos.maxHeight}px`
                    }
              }
              onClick={(e) => e.stopPropagation()}
            >
              <div className="rvp-head">
                <div>
                  <strong className="rvp-title">{activeMenuDance.title[lang]}</strong>
                  <span className="rvp-sub">{t.rep_v_pick}</span>
                </div>
                <button
                  ref={popCloseRef}
                  type="button"
                  className="rvp-cls"
                  aria-label="Close"
                  onClick={() => closePopover(true)}
                >
                  ×
                </button>
              </div>

              <div className="rvp-tree">
                {sortedPerformances.map((fest) => {
                  const isFestOpen = activeFestId === fest.id;
                  const festTotal = fest.totalVideos || 0;
                  const isMv = isMvEntry(fest);
                  const isFlagship = isPriorityFestival(fest);

                  return (
                    <div
                      key={fest.id}
                      className={`rvp-fest ${isMv ? 'is-mv' : ''} ${
                        isFlagship ? 'is-priority' : ''
                      } ${isFestOpen ? 'is-open' : ''}`}
                    >
                      <button
                        type="button"
                        className="rvp-fest-btn"
                        aria-expanded={isFestOpen}
                        onClick={() => toggleFestivalNode(fest)}
                      >
                        <span className="rvp-chev" aria-hidden="true">
                          {isFestOpen ? '▾' : '▸'}
                        </span>
                        {isMv && (
                          <span className="rvp-mv-tag" aria-hidden="true">
                            4K
                          </span>
                        )}
                        {isFlagship && (
                          <span className="rvp-prio-star" aria-hidden="true">
                            ★
                          </span>
                        )}
                        <span className="rvp-fest-lbl">{fest.festival[lang]}</span>
                        <span
                          className={`rvp-pill ${isMv ? 'is-mv' : ''} ${
                            isFlagship ? 'is-priority' : ''
                          }`}
                        >
                          {festTotal}
                        </span>
                      </button>

                      {isFestOpen && (
                        <div className="rvp-types">
                          {fest.groups.map((grp) => {
                            const typeKey = `${fest.id}__${grp.type}`;
                            const isTypeOpen = activeTypeKey === typeKey;
                            const typeLabel = getGroupTypeLabel(grp.type);
                            const turnCount = grp.turns?.length || 0;

                            return (
                              <div
                                key={typeKey}
                                className={`rvp-type ${isTypeOpen ? 'is-open' : ''}`}
                              >
                                <button
                                  type="button"
                                  className="rvp-type-btn"
                                  aria-expanded={isTypeOpen}
                                  onClick={() => toggleTypeNode(fest.id, grp.type)}
                                >
                                  <span className="rvp-chev" aria-hidden="true">
                                    {isTypeOpen ? '▾' : '▸'}
                                  </span>
                                  <span
                                    className={`rvp-type-dot ${
                                      grp.type === 'mv'
                                        ? 'is-mv'
                                        : grp.type === 'parade'
                                        ? 'is-parade'
                                        : 'is-stage'
                                    }`}
                                    aria-hidden="true"
                                  />
                                  <span className="rvp-type-lbl">{typeLabel}</span>
                                  <span className="rvp-type-cnt">
                                    {turnCount}{' '}
                                    {turnCount === 1 ? t.rep_v_turn1 : t.rep_v_turns}
                                  </span>
                                </button>

                                {isTypeOpen && (
                                  <div
                                    className="rvp-turns"
                                    role="region"
                                    aria-label={typeLabel}
                                    tabIndex={0}
                                  >
                                    {grp.turns.map((turnItem) => (
                                      <button
                                        key={turnItem.id}
                                        type="button"
                                        className="rvp-turn-btn"
                                        onClick={() =>
                                          handleSelectPerformanceTurn(
                                            activeMenuDance,
                                            fest,
                                            grp,
                                            turnItem
                                          )
                                        }
                                      >
                                        <span className="rvp-play-ico" aria-hidden="true">
                                          ▶
                                        </span>
                                        <strong className="rvp-turn-main">
                                          {turnItem.turn[lang]}
                                        </strong>
                                      </button>
                                    ))}
                                  </div>
                                )}
                              </div>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </>,
          document.body
        )}
    </section>
  );
});
