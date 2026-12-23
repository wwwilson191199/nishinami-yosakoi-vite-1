import { memo } from 'react';
import { ASSETS } from '../data/assets';
import { KasumiCloud, WaveOrnament } from './JapaneseMotifs';

export default memo(function About({ t }) {
  return (
    <section className="ab-sec sec-fit" id="about">
      <div className="ab-bg" aria-hidden="true">
        <img
          src={ASSETS.aboutBg}
          alt=""
          loading="lazy"
          decoding="async"
        />
      </div>
      <div className="ab-scrim" aria-hidden="true" />

      <KasumiCloud className="sec-cloud-tl" variant="gold" shape="suyari-b" />
      <KasumiCloud className="sec-cloud-br" variant="light" shape="zuiun-trail" />

      <div className="c ab-inner">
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
            <div className="hsv">9+</div>
            <div className="hsl">{t.st_rep}</div>
          </div>
        </div>

        <div className="tc ab-head">
          <span className="eye l ab-eye">{t.ab_eye}</span>
          <h2 className="st ab-title">{t.ab_title}</h2>
          <WaveOrnament variant="dark" />
          <p className="ab-lead">{t.ab_sub}</p>
        </div>

        <div className="ab-mid-space" aria-hidden="true" />

        <figure className="ab-quote-wrap">
          <blockquote className="ab-quote">{t.ab_q}</blockquote>
        </figure>

        <div className="pg3 ab-pillars">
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
    </section>
  );
});
