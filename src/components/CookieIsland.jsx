import { useEffect, useState } from 'react';

const KEY = 'nuvo_cookies';

export default function CookieIsland() {
  const [visible, setVisible] = useState(false);
  const [open, setOpen] = useState(false);
  const [closing, setClosing] = useState(false);

  useEffect(() => {
    try {
      if (localStorage.getItem(KEY)) return undefined;
    } catch { /* ignore storage errors */ }

    const show = () => setVisible(true);
    if (!document.documentElement.classList.contains('loading')) {
      const t = setTimeout(show, 350);
      return () => clearTimeout(t);
    }

    const mo = new MutationObserver(() => {
      if (!document.documentElement.classList.contains('loading')) {
        mo.disconnect();
        setTimeout(show, 350);
      }
    });
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
    return () => mo.disconnect();
  }, []);

  function choose(val) {
    try { localStorage.setItem(KEY, val); } catch { /* ignore */ }
    setClosing(true);
    setTimeout(() => setVisible(false), 300);
  }

  if (!visible) return null;

  return (
    <aside
      className={'cookie-island' + (open ? ' open' : '') + (closing ? ' closing' : '')}
      aria-label="Preferencias de cookies y caché"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
      onFocus={() => setOpen(true)}
      onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false); }}
      onClick={() => { if (!open) setOpen(true); }}
    >
      <div className="ci-shell">
        <div className="ci-row">
          <span className="ci-title">¿Aceptar cookies?</span>
          <div className="ci-actions">
            <button
              type="button"
              className="ci-btn ci-reject"
              aria-label="Rechazar cookies"
              title="Rechazar"
              onClick={(e) => { e.stopPropagation(); choose('rejected'); }}
            >
              <svg width="12" height="12" viewBox="0 0 14 14" aria-hidden="true">
                <path d="M3 3l8 8M11 3l-8 8" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" />
              </svg>
            </button>
            <button
              type="button"
              className="ci-btn ci-accept"
              aria-label="Aceptar cookies"
              title="Aceptar"
              onClick={(e) => { e.stopPropagation(); choose('accepted'); }}
            >
              <svg width="13" height="13" viewBox="0 0 16 16" aria-hidden="true">
                <path d="M3.2 8.4l3.1 3.1 6.5-6.8" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          </div>
        </div>

        <div className="ci-details">
          <div className="ci-details-in">
            <p className="ci-sub">
              Usamos cookies esenciales y caché local para recordar tu audio y mejorar la carga.{' '}
              <a href="#politicas" onClick={(e) => e.stopPropagation()}>Ver políticas</a>
            </p>
          </div>
        </div>
      </div>
    </aside>
  );
}
