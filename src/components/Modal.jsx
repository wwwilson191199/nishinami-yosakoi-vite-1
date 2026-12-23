import { memo, useState, useEffect } from 'react';
import { ASSETS } from '../data/assets';

export default memo(function Modal({ item, onClose, t }) {
  const images = item?.images?.length ? item.images : item?.image ? [item.image] : [];
  const [idx, setIdx] = useState(0);

  useEffect(() => {
    if (item) {
      setIdx(item.initialIndex || 0);
    }
  }, [item]);

  useEffect(() => {
    if (!item) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    function onKeyDown(e) {
      if (e.key === 'Escape') onClose();
      if (images.length > 1 && e.key === 'ArrowRight') {
        setIdx((prev) => (prev + 1) % images.length);
      }
      if (images.length > 1 && e.key === 'ArrowLeft') {
        setIdx((prev) => (prev - 1 + images.length) % images.length);
      }
    }
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [item, images.length, onClose]);

  const activeSrc = images[idx] || item?.image;

  return (
    <div
      className={`mbk ${item ? 'open' : ''}`}
      onClick={onClose}
      role="dialog"
      aria-modal="true"
    >
      {item && (
        <div className="mdg" onClick={(e) => e.stopPropagation()}>
          <button
            type="button"
            className="mcls"
            aria-label="Close"
            onClick={onClose}
          >
            ×
          </button>

          <div className="mimg">
            <img
              src={activeSrc}
              alt={item.title}
              onError={(e) => {
                e.currentTarget.onerror = null;
                e.currentTarget.src = ASSETS.era.hac_rua;
              }}
            />

            {images.length > 1 && (
              <>
                <button
                  type="button"
                  className="mnav mprev"
                  onMouseDown={(e) => e.preventDefault()}
                  aria-label="Previous photo"
                  onClick={() =>
                    setIdx((prev) => (prev - 1 + images.length) % images.length)
                  }
                >
                  ‹
                </button>
                <button
                  type="button"
                  className="mnav mnext"
                  onMouseDown={(e) => e.preventDefault()}
                  aria-label="Next photo"
                  onClick={() => setIdx((prev) => (prev + 1) % images.length)}
                >
                  ›
                </button>
                <span className="mcnt">
                  {idx + 1} / {images.length}
                </span>
              </>
            )}
          </div>

          {images.length > 1 && (
            <div className="mthumbs">
              {images.map((src, i) => (
                <button
                  key={src + i}
                  type="button"
                  className={`mth ${i === idx ? 'act' : ''}`}
                  onMouseDown={(e) => e.preventDefault()}
                  onClick={() => setIdx(i)}
                >
                  <img
                    src={src}
                    alt={`${item.title} ${i + 1}`}
                    onError={(e) => {
                      e.currentTarget.onerror = null;
                      e.currentTarget.src = ASSETS.era.hac_rua;
                    }}
                  />
                </button>
              ))}
            </div>
          )}

          <div className="mbody">
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem', alignItems: 'center' }}>
              <span className="gcat" style={{ marginBottom: 0 }}>
                {item.badge}
              </span>
              {item.meta && (
                <span style={{ fontSize: '0.74rem', color: 'var(--gold-l)', fontWeight: 600 }}>
                  · {item.meta}
                </span>
              )}
            </div>

            <h3 className="mtitle">
              {item.title}
            </h3>

            {item.location && (
              <div style={{ fontSize: '0.82rem', color: 'var(--sky-l)', marginBottom: '0.55rem' }}>
                📍 {item.location}
              </div>
            )}

            <p style={{ color: 'var(--tdm)', fontSize: '0.9rem', margin: '0 0 0.95rem' }}>
              {item.description}
            </p>

            {item.link && (
              <a
                href={item.link}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-p btn-sm"
              >
                {t.m_open}
              </a>
            )}
          </div>
        </div>
      )}
    </div>
  );
});
