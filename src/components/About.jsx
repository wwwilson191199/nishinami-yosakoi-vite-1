import { memo, useState } from 'react';
import { ASSETS } from '../data/assets';
import { REPERTOIRE } from '../data/repertoire';
import { FALLBACK_DATA_URI } from '../utils/imageFallback';

function AboutStoryMedia({ src, fallbackA, fallbackB, imgPos, zoomOrigin, imgTransform }) {
  const [resolvedSrc, setResolvedSrc] = useState(src);
  const [step, setStep] = useState(0);

  function handleError() {
    if (step === 0 && fallbackA && resolvedSrc !== fallbackA) {
      setStep(1);
      setResolvedSrc(fallbackA);
    } else if (step <= 1 && fallbackB && resolvedSrc !== fallbackB) {
      setStep(2);
      setResolvedSrc(fallbackB);
    } else if (step < 3) {
      setStep(3);
      setResolvedSrc(FALLBACK_DATA_URI);
    }
  }

  const imgStyle = {
    objectPosition: imgPos || 'center center',
    transformOrigin: zoomOrigin || 'center center',
    transform: imgTransform || 'scale(1.22)'
  };

  return (
    <div className="ab-pair-media" aria-hidden="true">
      <div className="ab-media-canvas">
        <img
          className="ab-media-sharp"
          src={resolvedSrc}
          alt=""
          loading="lazy"
          decoding="async"
          style={imgStyle}
          onError={handleError}
        />
        <img
          className="ab-media-blur"
          src={resolvedSrc}
          alt=""
          loading="lazy"
          decoding="async"
          style={imgStyle}
        />
        <div className="ab-media-dim" />
      </div>
    </div>
  );
}

export default memo(function About({ t }) {
  const stories = [
    {
      id: 's1',
      sideClass: 'is-photo-left',
      src: ASSETS.aboutBg,
      fallbackA: ASSETS.aboutBg2,
      fallbackB: FALLBACK_DATA_URI,
      imgPos: '50% 52%',
      zoomOrigin: '50% 50%',
      imgTransform: 'translate3d(-7%, 0, 0) scale(1.24)',
      quote: t.ab_q1,
      by: t.ab_q1_by
    },
    {
      id: 's2',
      sideClass: 'is-photo-right',
      src: ASSETS.aboutBg2 || ASSETS.aboutBg,
      fallbackA: ASSETS.aboutBg,
      fallbackB: FALLBACK_DATA_URI,
      imgPos: '56% 22%',
      zoomOrigin: '58% 26%',
      imgTransform: 'scale(1.22)',
      quote: t.ab_q2,
      by: t.ab_q2_by
    },
    {
      id: 's3',
      sideClass: 'is-photo-left is-ensemble',
      src: ASSETS.aboutBg3,
      fallbackA: ASSETS.aboutBg3Fallback,
      fallbackB: ASSETS.aboutBg2,
      imgPos: '0% 50%',
      zoomOrigin: '24% 52%',
      imgTransform: 'scale(1.03)',
      quote: t.ab_q3,
      by: t.ab_q3_by
    }
  ];

  const danceCountLabel = `${REPERTOIRE.length}+`;

  return (
    <section className="ab-sec" id="about" data-expanded="true">
      <div className="ab-flow">
        {/* Stage 1: Opening Origin & Heritage Header */}
        <div className="c">
          <div className="tc ab-head ab-stage">
            <span className="eye l ab-eye">{t.ab_eye}</span>
            <h2 className="st ab-title">{t.ab_title}</h2>
            <p className="ab-lead">{t.ab_sub}</p>
          </div>
        </div>

        {/* Stage 2: Full-Bleed Alternating Photo + Vertically Aligned Overlapping Quote Pairs */}
        <div className="ab-triptych">
          {stories.map((item) => (
            <div key={item.id} className={`ab-pair ${item.sideClass} ab-stage`}>
              <AboutStoryMedia
                src={item.src}
                fallbackA={item.fallbackA}
                fallbackB={item.fallbackB}
                imgPos={item.imgPos}
                zoomOrigin={item.zoomOrigin}
                imgTransform={item.imgTransform}
              />

              <div className="ab-pair-content">
                <figure className="ab-pair-quote">
                  <blockquote className="ab-quote">{item.quote}</blockquote>
                  {item.by && (
                    <figcaption className="ab-quote-by">
                      <span className="ab-quote-rule" aria-hidden="true" />
                      <span>{item.by}</span>
                    </figcaption>
                  )}
                </figure>
              </div>
            </div>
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
