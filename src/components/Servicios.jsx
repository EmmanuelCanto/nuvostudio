import { services } from '../data/site.js';
import Nuvo from './Nuvo.jsx';

// Página Servicios: las opciones que ofrece nüvo (datos en src/data/site.js -> services)
export default function Servicios() {
  return (
    <section className="sec light" id="servicios">
      <div className="wrap">
        <div className="meta"><span><Nuvo star={false} /> <span className="it">nuestros</span> servicios</span></div>
        <div className="head">
          <h2>Todo lo que tu contenido <em>necesita</em>.</h2>
          <p>Empezamos por la edición y sumamos lo que haga falta: video con IA, voces, tu página web o un paquete a tu medida para tus redes.</p>
        </div>
        <ul className="svc">
          {services.map((s) => (
            <li key={s.n}>
              <span className="svc-n">{s.n}</span>
              <h3>{s.title}</h3>
              <p>{s.desc}</p>
              <a href={s.href}>{s.cta} →</a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
