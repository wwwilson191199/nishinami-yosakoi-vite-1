import { memo, useState, useRef } from 'react';
import { ASSETS } from '../data/assets';
import { REPERTOIRE } from '../data/repertoire';
import { KasumiCloud, SeigaihaPattern, WaveOrnament } from './JapaneseMotifs';

const COLLAPSED_DANCES = 3;
const PEEK_DANCES = 6;

export default memo(function Repertoire({ lang, t, onOpenModal, onNavigate }) {
  const [expanded, setExpanded] = useState(false);
  const sectionRef = useRef(null);

  const hasOverflow = REPERTOIRE.length > COLLAPSED_DANCES;
  const isCollapsed = hasOverflow && !expanded;
  const visibleDances = isCollapsed ? REPERTOIRE.slice(0, PEEK_DANCES) : REPERTOIRE;
  const hiddenCount = Math.max(0, REPERTOIRE.length - COLLAPSED_DANCES);

  function handleCollapse() {
    setExpanded(false);
    requestAnimationFrame(() => {
      if (onNavigate) {
        onNavigate('repertoire');
      } else {
        sectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  }

  return (
    <section
      className="sec-l sec-fit"
      id="repertoire"
      ref={sectionRef}
      data-expanded={expanded ? 'true' : 'false'}
    >
      <SeigaihaPattern className="sec-seigaiha-tr" variant="light" />
      <KasumiCloud className="sec-cloud-tl" variant="navy" shape="suyari-a" />
      <KasumiCloud className="sec-cloud-br" variant="navy" shape="zuiun-wing" flip />

      <div className="c" style={{ position: 'relative', zIndex: 1 }}>
        <div className="tc sec-hd-compact">
          <span className="eye d">{t.rep_eye}</span>
          <h2 className="st">{t.rep_title}</h2>
          <WaveOrnament variant="light" />
        </div>

        <div className="ewrap">
          <div className={`eclip ${isCollapsed ? 'is-collapsed' : ''}`}>
            <div className="egrid">
              {visibleDances.map((dance) => {
                const imgs =
                  dance.images && dance.images.length ? dance.images : [dance.image];
                return (
                  <article
                    key={dance.id}
                    className="cl ecard"
                    onClick={() =>
                      onOpenModal({
                        image: imgs[0],
                        images: imgs,
                        initialIndex: 0,
                        badge: `${dance.year} · ${dance.eraTag[lang]}`,
                        title: dance.title[lang],
                        description: dance.description[lang],
                        link: dance.link
                      })
                    }
                  >
                    <div className="eb">
                      <img
                        src={dance.image}
                        alt={dance.title[lang]}
                        loading="lazy"
                        decoding="async"
                        style={dance.imgPos ? { objectPosition: dance.imgPos } : undefined}
                        onError={(e) => {
                          e.currentTarget.onerror = null;
                          e.currentTarget.src = ASSETS.era.hac_rua;
                        }}
                      />
                      {imgs.length > 1 && (
                        <span className="eb-cnt">
                          {imgs.length} {t.f_photos}
                        </span>
                      )}
                      <div className="ebs">
                        <span className="gcat" style={{ margin: 0 }}>
                          {dance.eraTag[lang]}
                        </span>
                        <span className="ey">{dance.year}</span>
                      </div>
                    </div>

                    <div className="ebody">
                      <h3>{dance.title[lang]}</h3>
                      <small className="esub">{dance.subtitle[lang]}</small>
                      <div className="efoot">
                        <a
                          href={dance.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn btn-p btn-sm"
                          onClick={(e) => e.stopPropagation()}
                        >
                          {t.rep_watch}
                        </a>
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
                <span>✦ {t.rep_more}</span>
                <span className="gmore-pill">+{hiddenCount}</span>
              </button>
            </div>
          )}
        </div>

        {hasOverflow && expanded && (
          <div className="tc" style={{ marginTop: '1.4rem' }}>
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
    </section>
  );
});
