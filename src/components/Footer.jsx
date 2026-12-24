import { memo } from 'react';

export default memo(function Footer({ t }) {
  return (
    <footer id="footer">
      <div className="c fin">
        <div className="fmeta">
          <p className="fcopy">{t.ft_copy}</p>
          <p className="fcred">{t.ft_credits}</p>
        </div>
        <a href="#hero" className="btn btn-ol btn-sm">
          {t.ft_top}
        </a>
      </div>
    </footer>
  );
});
