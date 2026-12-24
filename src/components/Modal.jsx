import { memo, useState, useEffect } from 'react';
import { ASSETS } from '../data/assets';

/**
 * Extracts 11-char YouTube videoId and optional start timestamp (seconds)
 * from standard watch?v=, youtu.be/, embed/, or shorts/ URLs.
 */
export function parseYouTubeUrl(rawUrl) {
  if (!rawUrl || typeof rawUrl !== 'string') return null;
  try {
    const u = new URL(rawUrl);
    const host = u.hostname.replace(/^www\./, '').toLowerCase();
    let videoId = '';

    if (host === 'youtu.be') {
      videoId = u.pathname.slice(1).split('/')[0];
    } else if (host === 'youtube.com' || host === 'm.youtube.com' || host === 'youtube-nocookie.com') {
      if (u.pathname === '/watch') {
        videoId = u.searchParams.get('v') || '';
      } else {
        const parts = u.pathname.split('/').filter(Boolean);
        if ((parts[0] === 'embed' || parts[0] === 'shorts' || parts[0] === 'live') && parts[1]) {
          videoId = parts[1];
        }
      }
    }

    if (!/^[A-Za-z0-9_-]{11}$/.test(videoId)) return null;

    const rawStart = u.searchParams.get('start') || u.searchParams.get('t') || '';
    let startSeconds = 0;
    if (/^\d+$/.test(rawStart)) {
      startSeconds = parseInt(rawStart, 10);
    } else if (rawStart) {
      const h = rawStart.match(/(\d+)h/i);
      const m = rawStart.match(/(\d+)m/i);
      const s = rawStart.match(/(\d+)s/i);
      startSeconds =
        (h ? parseInt(h[1], 10) * 3600 : 0) +
        (m ? parseInt(m[1], 10) * 60 : 0) +
        (s ? parseInt(s[1], 10) : 0);
    }

    return { videoId, startSeconds };
  } catch {
    return null;
  }
}

export default memo(function Modal({ item, onClose, t }) {
  const images = item?.images?.length ? item.images : item?.image ? [item.image] : [];
  const parsedYt = item?.videoId
    ? { videoId: item.videoId, startSeconds: item.startSeconds || 0 }
    : parseYouTubeUrl(item?.link);

  const [idx, setIdx] = useState(0);
  const [showVideo, setShowVideo] = useState(false);

  useEffect(() => {
    if (item) {
      setIdx(item.initialIndex || 0);
      setShowVideo(Boolean(item.videoMode && parsedYt?.videoId));
    } else {
      setShowVideo(false);
    }
  }, [item, parsedYt?.videoId]);

  useEffect(() => {
    if (!item) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    function onKeyDown(e) {
      if (e.key === 'Escape') onClose();
      if (!showVideo && images.length > 1 && e.key === 'ArrowRight') {
        setIdx((prev) => (prev + 1) % images.length);
      }
      if (!showVideo && images.length > 1 && e.key === 'ArrowLeft') {
        setIdx((prev) => (prev - 1 + images.length) % images.length);
      }
    }
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [item, showVideo, images.length, onClose]);

  const activeSrc = images[idx] || item?.image;
  const isPlayingEmbed = Boolean(showVideo && parsedYt?.videoId);

  const embedSrc = isPlayingEmbed
    ? `https://www.youtube-nocookie.com/embed/${parsedYt.videoId}?autoplay=1&rel=0&modestbranding=1&playsinline=1${
        parsedYt.startSeconds > 0 ? `&start=${parsedYt.startSeconds}` : ''
      }`
    : '';

  return (
    <div
      className={`mbk ${item ? 'open' : ''}`}
      onClick={onClose}
      role="dialog"
      aria-modal="true"
    >
      {item && (
        <div
          className={`mdg ${isPlayingEmbed ? 'is-video' : ''}`}
          onClick={(e) => e.stopPropagation()}
        >
          <button
            type="button"
            className="mcls"
            aria-label="Close"
            onClick={onClose}
          >
            ×
          </button>

          {isPlayingEmbed ? (
            <div className="mvid">
              <iframe
                key={embedSrc}
                className="mvid-frame"
                src={embedSrc}
                title={item.title || 'Nishinami Yosakoi Performance'}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
              />
            </div>
          ) : (
            <>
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
            </>
          )}

          <div className={`mbody ${isPlayingEmbed ? 'is-video-body' : ''}`}>
            <div className="mmeta-main">
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem', alignItems: 'center' }}>
                <span className="gcat" style={{ marginBottom: 0 }}>
                  {item.badge}
                </span>
                {item.meta && (
                  <span style={{ fontSize: '0.74rem', color: 'var(--gold-l)', fontWeight: 600 }}>
                    · {item.meta}
                  </span>
                )}
                {isPlayingEmbed && item.location && (
                  <span className="mvid-loc">· 📍 {item.location}</span>
                )}
              </div>

              <h3 className="mtitle">{item.title}</h3>

              {!isPlayingEmbed && item.location && (
                <div style={{ fontSize: '0.82rem', color: 'var(--sky-l)', marginBottom: '0.55rem' }}>
                  📍 {item.location}
                </div>
              )}

              {!isPlayingEmbed && item.description && (
                <p style={{ color: 'var(--tdm)', fontSize: '0.9rem', margin: '0 0 0.95rem' }}>
                  {item.description}
                </p>
              )}
            </div>

            <div className="mactions">
              {parsedYt && !isPlayingEmbed && (
                <button
                  type="button"
                  className="btn btn-g btn-sm"
                  onClick={() => setShowVideo(true)}
                >
                  {t.m_play_here}
                </button>
              )}

              {isPlayingEmbed && images.length > 0 && (
                <button
                  type="button"
                  className="btn btn-ol btn-sm"
                  onClick={() => setShowVideo(false)}
                >
                  {t.m_view_photos}
                </button>
              )}

              {item.link && (
                <a
                  href={item.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`btn ${parsedYt ? 'btn-ol' : 'btn-p'} btn-sm`}
                >
                  {parsedYt ? t.m_yt_ext : t.m_open}
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
});
