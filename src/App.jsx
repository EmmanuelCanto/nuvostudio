import { useEffect } from 'react';
import { AudioProvider } from './audio/AudioProvider.jsx';
import { createRouter } from './router.js';
import { fitPills } from './scenes/anim.js';
import { initScreens } from './screens.js';
import { founders } from './data/site.js';
import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import Trust from './components/Trust.jsx';
import ServicesIntro from './components/ServicesIntro.jsx';
import Servicios from './components/Servicios.jsx';
import Motion from './components/Motion.jsx';
import Edicion from './components/Edicion.jsx';
import VideosGallery from './components/VideosGallery.jsx';
import Paquetes from './components/Paquetes.jsx';
import Voces from './components/Voces.jsx';
import Proceso from './components/Proceso.jsx';
import Nosotros from './components/Nosotros.jsx';
import Faq from './components/Faq.jsx';
import Contacto from './components/Contacto.jsx';
import Footer from './components/Footer.jsx';
import Perfil from './components/Perfil.jsx';
import Loader from './components/Loader.jsx';

export default function App() {

  useEffect(() => {
    const router = createRouter();
    // "Descargar CV" y enlaces de relleno con href="#": no hacen nada hasta que se reemplacen
    const onClick = (e) => { const a = e.target.closest ? e.target.closest('a[href="#"]') : null; if (a) e.preventDefault(); };
    document.addEventListener('click', onClick);
    window.addEventListener('hashchange', router.route);
    const offScreens = initScreens(); // antes de route(): los enlaces #seccion usan las posiciones de las pantallas
    router.route();
    fitPills();
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => fitPills());
    return () => { offScreens(); document.removeEventListener('click', onClick); window.removeEventListener('hashchange', router.route); };
  }, []);

  return (
    <AudioProvider>
      <Loader />
      <a className="skip" href="#contenido">Saltar al contenido</a>
      <Header />
      <main id="contenido">
        {/* ======================= PÁGINAS (una por sección del menú) =======================
            Cada .view es una página; el menú cambia de página (src/router.js).
            Dentro de una página, cada .screen sigue siendo una pantalla (src/screens.js). */}
        <div className="view" id="view-inicio" data-view="inicio">
          <div className="screen screen-hero"><Hero /><Trust /></div>
          <div className="screen"><Edicion /></div>
          <div className="screen"><ServicesIntro /></div>
          <div className="screen"><Motion /></div>
          <div className="screen"><Proceso /></div>
        </div>
        <div className="view" id="view-servicios" data-view="servicios" hidden><div className="screen"><Servicios /></div></div>
        <div className="view" id="view-clientes" data-view="clientes" hidden><div className="screen"><VideosGallery /></div></div>
        <div className="view" id="view-paquetes" data-view="paquetes" hidden><div className="screen"><Paquetes /></div></div>
        <div className="view" id="view-voces" data-view="voces" hidden><div className="screen"><Voces /></div></div>
        <div className="view" id="view-nosotros" data-view="nosotros" hidden><div className="screen"><Nosotros /></div></div>
        <div className="view" id="view-preguntas" data-view="preguntas" hidden><div className="screen"><Faq /></div></div>
        <div className="view" id="view-contacto" data-view="contacto" hidden><div className="screen"><Contacto /></div></div>
        {/* ======================= VISTAS: PERFIL 1 y 2 (datos en src/data/site.js) ======================= */}
        <Perfil founder={founders[0]} index={0} />
        <Perfil founder={founders[1]} index={1} />
      </main>
      <Footer />
    </AudioProvider>
  );
}
