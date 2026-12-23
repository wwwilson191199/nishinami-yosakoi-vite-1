import { memo } from 'react';

export default memo(function Footer({ t, onNavigate }) {
  function handleTop(e) {
    if (onNavigate) {
      e.preventDefault();
      onNavigate('hero');
    }
  }

  return (
    <footer id="footer">
      <div className="c fin">
        <p className="fcopy">{t.ft_copy}</p>
        <a href="#hero" className="btn btn-ol btn-sm" onClick={handleTop}>
          {t.ft_top}
        </a>
      </div>
    </footer>
  );
});
