import { memo } from 'react';
import { ASSETS } from '../data/assets';
import { REPERTOIRE } from '../data/repertoire';
import { handleImageFallback } from '../utils/imageFallback';

export default memo(function About({ t }) {
  const quotes = [
    { id: 'q1', side: 'is-left', text: t.ab_q1, by: t.ab_q1_by },
    { id: 'q2', side: 'is-right', text: t.ab_q2, by: t.ab_q2_by },
    { id: 'q3', side: 'is-left', text: t.ab_q3, by: t.ab_q3_by }
  ];
  const danceCountLabel = `${REPERTOIRE.length}+`;

  return (
    <section className="ab-sec" id="about" data-expanded="true">
      {/* Staggered Side-by-Side Dual Photo Stage (Left-Upper & Right-Lower Offset, Lightened Scrim) */}
      <div className="ab-bg-diptych" aria-hidden="true">
        <div className="ab-bg-pane is-left">
          <img
            src={ASSETS.aboutBg}
            alt=""
            loading="lazy"
            decoding="async"
            onError={(e) => handleImageFallback(e, ASSETS.aboutBg2)}
          />
        </div>
        <div className="ab-bg-pane is-right">
          <img
            src={ASSETS.aboutBg2 || ASSETS.aboutBg}
            alt=""
            loading="lazy"
            decoding="async"
            onError={(e) => handleImageFallback(e, ASSETS.aboutBg2)}
          />
        </div>
        <div className="ab-scrim" />
      </div>

      <div className="ab-flow">
        {/* Stage 1: Opening Origin & Heritage Header */}
        <div className="c">
          <div className="tc ab-head ab-stage">
            <span className="eye l ab-eye">{t.ab_eye}</span>
            <h2 className="st ab-title">{t.ab_title}</h2>
            <p className="ab-lead">{t.ab_sub}</p>
          </div>
        </div>

        {/* Stage 2: Detached Side-Rail Quotes Corridor */}
        <div className="ab-quotes-rail">
          {quotes.map((q) => (
            <figure key={q.id} className={`ab-side-quote ${q.side} ab-stage`}>
              <blockquote className="ab-quote">{q.text}</blockquote>
              {q.by && <figcaption className="ab-quote-by">{q.by}</figcaption>}
            </figure>
          ))}
        </div>

        {/* Stage 3 & 4: Deep Milestones Bar + Three Heritage Pillars */}
        <div className="c ab-lower">
          <div className="ab-milestones ab-stage">
            <div className="tc">
              <span className="eye l ab-ms-eye">{t.ab_ms_eye}</span>
            </div>
            <div className="hstats ab-stats">
              <div className="hstat-i">
                <div className="hsv">~100</div>
                <div className="hsl">{t.st_mem}</div>
              </div>
              <div className="hstat-i">
                <div className="hsv">{t.st_yrs_val}</div>
                <div className="hsl">{t.st_yrs}</div>
              </div>
              <div className="hstat-i">
                <div className="hsv">{danceCountLabel}</div>
                <div className="hsl">{t.st_rep}</div>
              </div>
            </div>
          </div>

          <div className="pg3 ab-pillars ab-stage">
            <article className="ab-pillar">
              <span className="ab-pillar-gem" aria-hidden="true">✦</span>
              <div>
                <h3>{t.p1_t}</h3>
                <p>{t.p1_d}</p>
              </div>
            </article>

            <article className="ab-pillar">
              <span className="ab-pillar-gem" aria-hidden="true">✦</span>
              <div>
                <h3>{t.p2_t}</h3>
                <p>{t.p2_d}</p>
              </div>
            </article>

            <article className="ab-pillar">
              <span className="ab-pillar-gem" aria-hidden="true">✦</span>
              <div>
                <h3>{t.p3_t}</h3>
                <p>{t.p3_d}</p>
              </div>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
});
