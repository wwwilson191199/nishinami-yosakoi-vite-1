import { memo } from 'react';
import { ASSETS } from '../data/assets';

export default memo(function Footer({ t, onNavigate }) {
  function handleTop(e) {
    if (onNavigate) {
      e.preventDefault();
      onNavigate('hero');
    }
  }

  return (
    <footer id="footer">
      <div className="c">
        <div className="fin">
          <a href="#hero" className="brand" onClick={handleTop}>
            <span className="crest">
              <img src={ASSETS.crest} alt="Nishinami" />
            </span>
            <span className="bn">NISHINAMI YOSAKOI</span>
          </a>
          <a href="#hero" className="btn btn-ol btn-sm" onClick={handleTop}>
            {t.ft_top}
          </a>
        </div>
        <p style={{ margin: '0.9rem 0 0' }}>{t.ft_copy}</p>
      </div>
    </footer>
  );
});
