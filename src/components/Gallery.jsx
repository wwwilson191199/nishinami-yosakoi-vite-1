import { memo, useMemo, useState, useRef } from 'react';
import { ASSETS } from '../data/assets';
import { GALLERY_ITEMS } from '../data/repertoire';
import { KasumiCloud, SeigaihaPattern, WaveOrnament } from './JapaneseMotifs';

const COLLAPSED_PREVIEW_COUNT = 3;
const PEEK_RENDER_COUNT = 6;

export default memo(function Gallery({ lang, t, onOpenModal }) {
  const [filter, setFilter] = useState('all');
  const [expanded, setExpanded] = useState(false);
  const sectionRef = useRef(null);

  const filteredItems = useMemo(
    () =>
      filter === 'all'
        ? GALLERY_ITEMS
        : GALLERY_ITEMS.filter((item) => item.category === filter),
    [filter]
  );

  const hasOverflow = filteredItems.length > COLLAPSED_PREVIEW_COUNT;
  const isCollapsed = hasOverflow && !expanded;
  const displayedItems = isCollapsed
    ? filteredItems.slice(0, PEEK_RENDER_COUNT)
    : filteredItems;
  const hiddenCount = Math.max(0, filteredItems.length - COLLAPSED_PREVIEW_COUNT);

  function handleFilterChange(nextFilter) {
    setFilter(nextFilter);
    setExpanded(false);
  }

  function handleCollapse() {
    setExpanded(false);
    sectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  return (
    <section
      className="sec-d sec-fit"
      id="gallery"
      ref={sectionRef}
      data-expanded={expanded ? 'true' : 'false'}
    >
      <SeigaihaPattern className="sec-seigaiha-tr" variant="dark" />
      <KasumiCloud className="sec-cloud-tl" variant="light" shape="zuiun-billow" />
      <KasumiCloud className="sec-cloud-br" variant="gold" shape="suyari-c" />

      <div className="c" style={{ position: 'relative', zIndex: 1 }}>
        <div className="tc sec-hd-compact">
          <span className="eye l">{t.gal_eye}</span>
          <h2 className="st">{t.gal_title}</h2>
          <WaveOrnament variant="dark" />
          <p className="ss" style={{ color: 'var(--tdm)' }}>
            {t.gal_sub}
          </p>
        </div>

        <div className="fbar fbar-compact">
          {[
            { id: 'all', label: t.gf_all },
            { id: 'team', label: t.gf_team },
            { id: 'fest26', label: t.gf_fest },
            { id: 'era', label: t.gf_era }
          ].map((btn) => (
            <button
              key={btn.id}
              type="button"
              className={`fc ${filter === btn.id ? 'act' : ''}`}
              onClick={() => handleFilterChange(btn.id)}
            >
              {btn.label}
            </button>
          ))}
        </div>

        <div className="gwrap">
          <div className={`gclip ${isCollapsed ? 'is-collapsed' : ''}`}>
            <div className="ggrid">
              {displayedItems.map((item) => (
                <article
                  key={item.id}
                  className="gcard"
                  onClick={() =>
                    onOpenModal({
                      image: item.image,
                      images: item.images || [item.image],
                      initialIndex: item.initialIndex || 0,
                      badge: item.badge[lang],
                      meta: item.meta ? item.meta[lang] : '',
                      title: item.title[lang],
                      location: item.subtitle ? item.subtitle[lang] : '',
                      description: item.description[lang],
                      link: item.link
                    })
                  }
                >
                  <div className="gmed">
                    <img
                      src={item.image}
                      alt={item.title[lang]}
                      loading="lazy"
                      decoding="async"
                      style={item.imgPos ? { objectPosition: item.imgPos } : undefined}
                      onError={(e) => {
                        e.currentTarget.onerror = null;
                        e.currentTarget.src = ASSETS.era.hac_rua;
                      }}
                    />
                    <div className="gov">
                      <span className="gcat">{item.badge[lang]}</span>
                      <h3>{item.title[lang]}</h3>
                      <p>{item.subtitle[lang]}</p>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>

          {isCollapsed && (
            <div className="gfade">
              <button
                type="button"
                className="btn btn-g gmore-btn"
                onClick={() => setExpanded(true)}
              >
                <span>✦ {t.gal_more}</span>
                <span className="gmore-pill">+{hiddenCount}</span>
              </button>
            </div>
          )}
        </div>

        {hasOverflow && expanded && (
          <div className="tc" style={{ marginTop: '1.4rem' }}>
            <button
              type="button"
              className="btn btn-ol btn-sm"
              onClick={handleCollapse}
            >
              {t.gal_less}
            </button>
          </div>
        )}
      </div>
    </section>
  );
});
