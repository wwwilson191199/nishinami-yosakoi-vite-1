import { memo, useState, useEffect, useRef } from 'react';
import { ASSETS } from '../data/assets';
import { handleImageFallback } from '../utils/imageFallback';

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

  const dialogRef = useRef(null);
  const closeBtnRef = useRef(null);
  const prevFocusRef = useRef(null);

  useEffect(() => {
    if (item) {
      setIdx(item.initialIndex || 0);
      setShowVideo(Boolean(item.videoMode && parsedYt?.videoId));
    } else {
      setShowVideo(false);
    }
  }, [item, parsedYt?.videoId]);

  // Move focus into Modal on open, trap Tab inside, and restore focus to trigger on close
  useEffect(() => {
    if (!item) return undefined;

    prevFocusRef.current = document.activeElement;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const focusRaf = requestAnimationFrame(() => {
      closeBtnRef.current?.focus?.();
    });

    function onKeyDown(e) {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
        return;
      }

      if (e.key === 'Tab' && dialogRef.current) {
        const focusables = dialogRef.current.querySelectorAll(
          'button:not(:disabled), [href], iframe, input, select, textarea, [tabindex]:not([tabindex="-1"])'
        );
        if (!focusables.length) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
        return;
      }

      if (!showVideo && images.length > 1 && e.key === 'ArrowRight') {
        setIdx((prev) => (prev + 1) % images.length);
      } else if (!showVideo && images.length > 1 && e.key === 'ArrowLeft') {
        setIdx((prev) => (prev - 1 + images.length) % images.length);
      }
    }

    window.addEventListener('keydown', onKeyDown);
    return () => {
      cancelAnimationFrame(focusRaf);
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
      const toRestore = prevFocusRef.current;
      if (toRestore && typeof toRestore.focus === 'function') {
        requestAnimationFrame(() => {
          toRestore.focus();
        });
      }
    };
  }, [item, showVideo, images.length, onClose]);

  const activeSrc = images[idx] || item?.image;
  const isPlayingEmbed = Boolean(showVideo && parsedYt?.videoId);
  const isGalleryPreview = Boolean(item?.isGalleryPreview && !isPlayingEmbed);

  const embedSrc = isPlayingEmbed
    ? `https://www.youtube-nocookie.com/embed/${parsedYt.videoId}?autoplay=1&rel=0&modestbranding=1&playsinline=1${
        parsedYt.startSeconds > 0 ? `&start=${parsedYt.startSeconds}` : ''
      }`
    : '';

  const showActionRow =
    !isGalleryPreview &&
    Boolean(
      (parsedYt && !isPlayingEmbed) ||
        (isPlayingEmbed && images.length > 0) ||
        item?.link
    );

  return (
    <div
      className={`mbk ${item ? 'open' : ''}`}
      onClick={onClose}
      aria-hidden={!item}
    >
      {item && (
        <div
          ref={dialogRef}
          className={`mdg ${isPlayingEmbed ? 'is-video' : ''} ${
            isGalleryPreview ? 'is-gallery-preview' : ''
          }`}
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-title"
          onClick={(e) => e.stopPropagation()}
        >
          <button
            ref={closeBtnRef}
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
                  onError={(e) =>
                    handleImageFallback(
                      e,
                      item.fallbackImage || ASSETS.aboutBg2,
                      ASSETS.aboutBg2
                    )
                  }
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
                        onError={(e) =>
                          handleImageFallback(
                            e,
                            item.fallbackImage || ASSETS.aboutBg2,
                            ASSETS.aboutBg2
                          )
                        }
                      />
                    </button>
                  ))}
                </div>
              )}
            </>
          )}

          {isGalleryPreview ? (
            <div className="mbody is-gallery-body">
              <div className="mgal-head">
                <div className="mmeta-top">
                  {item.badge && <span className="gcat mcat">{item.badge}</span>}
                  {item.credit && <span className="mcredit-inline">📷 {item.credit}</span>}
                </div>

                <h3 className="mtitle" id="modal-title">
                  {item.title}
                </h3>

                {(item.subtitle || item.location || item.meta) && (
                  <div className="mgal-subrow">
                    {item.subtitle && <span className="mgal-sub">{item.subtitle}</span>}
                    {item.location && <span className="mgal-loc">📍 {item.location}</span>}
                    {item.meta && <span className="mmeta-tag">{item.meta}</span>}
                  </div>
                )}
              </div>

              {item.description && (
                <div className="mgal-desc">
                  <p className="mdesc">{item.description}</p>
                </div>
              )}
            </div>
          ) : (
            <div className={`mbody ${isPlayingEmbed ? 'is-video-body' : ''}`}>
              <div className="mmeta-main">
                <div className="mmeta-top">
                  <span className="gcat mcat">{item.badge}</span>
                  {item.meta && <span className="mmeta-tag">· {item.meta}</span>}
                </div>

                <h3 className="mtitle" id="modal-title">
                  {item.title}
                </h3>

                {!isPlayingEmbed && item.location && (
                  <div className="mloc">📍 {item.location}</div>
                )}

                {!isPlayingEmbed && item.credit && (
                  <div className="mcredit">📷 {item.credit}</div>
                )}

                {!isPlayingEmbed && item.description && (
                  <p className="mdesc">{item.description}</p>
                )}
              </div>

              {showActionRow && (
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
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
});
