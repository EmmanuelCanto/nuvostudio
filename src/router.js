import { titles } from './data/site.js';
import { fitPills, reduceMotion } from './scenes/anim.js';
import { scrollYFor, scrollToY } from './screens.js';

/*
  Sitio por páginas. Cada <div class="view" id="view-NOMBRE" data-view="NOMBRE"> es una página.
    #inicio (o vacío)      -> página inicio
    #NOMBRE                -> si existe #view-NOMBRE, esa página (ej. #perfil-1)
    #id-de-una-sección     -> la página que contiene esa sección (ej. #paquetes, #faq, #contacto)
                              y, si es algo dentro de la página (ej. #politica-etica), baja hasta ahí
    hash inválido          -> inicio
  Avisa con el evento "viewchange" (detail = nombre de la página) para marcar el menú.
*/
const ALIASES = { portafolio: 'clientes', faq: 'preguntas', 'politica-etica': 'voces' };

export function createRouter() {
  let current = null;
  let pendingObserver = null;
  const reduce = reduceMotion();
  const views = () => Array.prototype.slice.call(document.querySelectorAll('.view'));

  function show(view) {
    if (current === view) return false;
    views().forEach((v) => { v.hidden = v !== view; v.classList.remove('enter'); });
    void view.offsetWidth;
    view.classList.add('enter');
    const name = view.dataset.view;
    document.title = titles[name] || titles.home;
    current = view;
    fitPills();
    window.dispatchEvent(new CustomEvent('viewchange', { detail: name }));
    return true;
  }

  function route() {
    if (pendingObserver) { pendingObserver.disconnect(); pendingObserver = null; }
    let hash = (location.hash || '#inicio').replace(/^#/, '');
    if (!/^[a-z0-9-]+$/i.test(hash)) hash = 'inicio';
    let view = document.getElementById('view-' + hash);
    let target = null;
    if (!view) {
      target = document.getElementById(hash);
      view = target && target.closest('.view');
    }
    if (!view && ALIASES[hash]) {
      view = document.getElementById('view-' + ALIASES[hash]);
    }
    if (!view) { view = document.getElementById('view-inicio'); target = null; }
    const changed = show(view);
    // ¿El destino es la sección principal de la página o algo dentro de ella?
    const first = view.querySelector('section, .hero');
    const inner = target && target !== first && !(first && first.contains(target) && target.tagName === 'SECTION');
    if (changed) {
      window.scrollTo(0, 0);
      if (inner) requestAnimationFrame(() => requestAnimationFrame(() => scrollToY(scrollYFor(target), !reduce)));
    } else if (target) {
      scrollToY(inner ? scrollYFor(target) : 0, !reduce);
    } else {
      scrollToY(0, !reduce);
    }
    if (!target && ALIASES[hash] && hash !== ALIASES[hash]) {
      pendingObserver = new MutationObserver(() => {
        const el = document.getElementById(hash);
        if (!el) return;
        pendingObserver.disconnect();
        pendingObserver = null;
        requestAnimationFrame(() => scrollToY(scrollYFor(el), !reduce));
      });
      pendingObserver.observe(view, { childList: true, subtree: true });
    }
  }
  return { route, show };
}
