import { lazy, Suspense, useEffect, useState } from 'react';
import { AudioProvider } from './audio/AudioProvider.jsx';
import { createRouter } from './router.js';
import { fitPills } from './scenes/anim.js';
import { initScreens } from './screens.js';
import { founders } from './data/site.js';
import Header from './components/Header.jsx';
import Trust from './components/Trust.jsx';
import ServicesIntro from './components/ServicesIntro.jsx';
import Motion from './components/Motion.jsx';
import Edicion, { EdicionDetalles } from './components/Edicion.jsx';
import Proceso from './components/Proceso.jsx';
import Footer from './components/Footer.jsx';
import Perfil from './components/Perfil.jsx';
import Loader from './components/Loader.jsx';
import CookieIsland from './components/CookieIsland.jsx';

const Servicios = lazy(() => import('./components/Servicios.jsx'));
const VideosGallery = lazy(() => import('./components/VideosGallery.jsx'));
const Paquetes = lazy(() => import('./components/Paquetes.jsx'));
const Voces = lazy(() => import('./components/Voces.jsx'));
const Nosotros = lazy(() => import('./components/Nosotros.jsx'));
const Faq = lazy(() => import('./components/Faq.jsx'));
const Contacto = lazy(() => import('./components/Contacto.jsx'));
const Politicas = lazy(() => import('./components/Politicas.jsx'));

const VIEW_ALIASES = { portafolio: 'clientes', faq: 'preguntas', 'politica-etica': 'voces' };
const resolveView = (h) => VIEW_ALIASES[h] || h;

export default function App() {
  const [mountedViews, setMountedViews] = useState(() => {
    const h = resolveView((typeof window !== 'undefined' ? window.location.hash : '').slice(1));
    return h ? { [h]: true } : {};
  });

  useEffect(() => {
    const router = createRouter();
    // "Descargar CV" y enlaces de relleno con href="#": no hacen nada hasta que se reemplacen
    const onClick = (e) => { const a = e.target.closest ? e.target.closest('a[href="#"]') : null; if (a) e.preventDefault(); };
    const mountView = (name) => {
      if (name) setMountedViews((prev) => (prev[name] ? prev : { ...prev, [name]: true }));
    };
    const onViewChange = (e) => mountView(e.detail);
    const onHash = () => {
      mountView(resolveView(window.location.hash.slice(1)));
      router.route();
    };
    document.addEventListener('click', onClick);
    window.addEventListener('viewchange', onViewChange);
    window.addEventListener('hashchange', onHash);
    const offScreens = initScreens(); // antes de route(): los enlaces #seccion usan las posiciones de las pantallas
    router.route();
    fitPills();
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => fitPills());
    return () => { offScreens(); document.removeEventListener('click', onClick); window.removeEventListener('viewchange', onViewChange); window.removeEventListener('hashchange', onHash); };
  }, []);

  return (
    <AudioProvider>
      <Loader />
      <CookieIsland />
      <a className="skip" href="#contenido">Saltar al contenido</a>
      <Header />
      <main id="contenido">
        {/* ======================= PÁGINAS (una por sección del menú) =======================
            Cada .view es una página; el menú cambia de página (src/router.js).
            Dentro de una página, cada .screen sigue siendo una pantalla (src/screens.js). */}
        <div className="view" id="view-inicio" data-view="inicio">
          <div className="screen screen-hero"><Edicion startMuted combined /><Trust /></div>
          <div className="screen"><EdicionDetalles /></div>
          <div className="screen"><ServicesIntro /></div>
          <div className="screen"><Motion /></div>
          <div className="screen"><Proceso /></div>
        </div>
        <Suspense fallback={null}>
          <div className="view" id="view-servicios" data-view="servicios" hidden><div className="screen">{mountedViews.servicios && <Servicios />}</div></div>
          <div className="view" id="view-clientes" data-view="clientes" hidden><div className="screen">{mountedViews.clientes && <VideosGallery />}</div></div>
          <div className="view" id="view-paquetes" data-view="paquetes" hidden><div className="screen">{mountedViews.paquetes && <Paquetes />}</div></div>
          <div className="view" id="view-voces" data-view="voces" hidden><div className="screen">{mountedViews.voces && <Voces />}</div></div>
          <div className="view" id="view-nosotros" data-view="nosotros" hidden><div className="screen">{mountedViews.nosotros && <Nosotros />}</div></div>
          <div className="view" id="view-preguntas" data-view="preguntas" hidden><div className="screen">{mountedViews.preguntas && <Faq />}</div></div>
          <div className="view" id="view-contacto" data-view="contacto" hidden><div className="screen">{mountedViews.contacto && <Contacto />}</div></div>
          <div className="view" id="view-politicas" data-view="politicas" hidden><div className="screen">{mountedViews.politicas && <Politicas />}</div></div>
        </Suspense>
        {/* ======================= VISTAS: PERFIL 1 y 2 (datos en src/data/site.js) ======================= */}
        <Perfil founder={founders[0]} index={0} />
        <Perfil founder={founders[1]} index={1} />
      </main>
      <Footer />
    </AudioProvider>
  );
}
