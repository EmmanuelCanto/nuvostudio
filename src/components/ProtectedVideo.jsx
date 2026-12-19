import { forwardRef, useEffect, useRef } from 'react';
import { blockMediaEvent, loadProtectedBlob } from '../utils/secureVideo.js';

/**
 * Reproductor de video protegido con carga diferida (lazy):
 * 1. Solo descarga el contenedor binario (.bin) cuando el video es visible en pantalla.
 * 2. Carga binaria ofuscada en memoria (sin URL .mp4 en el DOM ni en el código).
 * 3. Bloqueo de menú contextual, arrastre, Picture-in-Picture y controles de descarga.
 * 4. Capa protectora transparente (.vid-shield) sobre el elemento <video>.
 */
const ProtectedVideo = forwardRef(function ProtectedVideo(
  { token, poster, className = '', onPlay, onPause, onEnded, onClick, muted = true, loop = false, playsInline = true, preload = 'metadata' },
  forwardedRef
) {
  const innerRef = useRef(null);
  const videoEl = forwardedRef || innerRef;

  useEffect(() => {
    let alive = true;
    let activeUrl = null;
    let started = false;
    let idleId = 0;
    const el = typeof videoEl === 'function' ? null : videoEl.current;
    if (!token || !el) return undefined;

    el.muted = muted;

    const startLoad = () => {
      if (started || !alive) return;
      started = true;
      if (poster && !el.poster) el.poster = poster;
      loadProtectedBlob(token)
        .then((blob) => {
          if (!alive || !el) return;
          activeUrl = URL.createObjectURL(blob);
          el.src = activeUrl;
        })
        .catch(() => {
          /* silencioso en caso de cancelación */
        });
    };

    let io = null;
    let mo = null;
    const triggerLoad = () => {
      if (preload === 'auto' && document.documentElement.classList.contains('loading')) {
        if (!mo) {
          mo = new MutationObserver(() => {
            if (!document.documentElement.classList.contains('loading')) {
              mo.disconnect();
              mo = null;
              startLoad();
            }
          });
          mo.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
        }
        return;
      }
      startLoad();
    };

    if ('IntersectionObserver' in window) {
      io = new IntersectionObserver(
        (entries) => {
          if (entries.some((e) => e.isIntersecting)) {
            io.disconnect();
            triggerLoad();
          }
        },
        { rootMargin: '180px' }
      );
      io.observe(el);
    } else {
      triggerLoad();
    }

    return () => {
      alive = false;
      if (io) io.disconnect();
      if (mo) mo.disconnect();
      if (idleId) window.clearTimeout(idleId);
      if (activeUrl) {
        URL.revokeObjectURL(activeUrl);
        activeUrl = null;
      }
      if (el) {
        el.removeAttribute('src');
        el.load();
      }
    };
  }, [token, videoEl, preload]);

  return (
    <>
      <video
        ref={videoEl}
        className={className}
        poster={preload === 'auto' ? poster : undefined}
        loop={loop}
        playsInline={playsInline}
        preload={preload}
        controlsList="nodownload noplaybackrate noremoteplayback"
        disablePictureInPicture
        disableRemotePlayback
        draggable={false}
        onContextMenu={blockMediaEvent}
        onDragStart={blockMediaEvent}
        onPlay={onPlay}
        onPause={onPause}
        onEnded={onEnded}
        onClick={onClick}
      />
      <div
        className="vid-shield"
        aria-hidden="true"
        onContextMenu={blockMediaEvent}
        onDragStart={blockMediaEvent}
        onClick={onClick}
      />
    </>
  );
});

export default ProtectedVideo;
