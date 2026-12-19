import Nuvo from './Nuvo.jsx';

export default function Politicas() {
  return (
    <section className="sec dark" id="politicas">
      <div className="wrap">
        <div className="meta"><span><Nuvo star={false} /> <span className="it">políticas</span> · privacidad y caché</span></div>
        <div className="head">
          <h2>Transparencia en <em>cookies, caché y uso</em>.</h2>
          <p>Usamos lo mínimo indispensable para que el sitio cargue rápido, recuerde tu preferencia de sonido y proteja el material audiovisual del portafolio.</p>
        </div>

        <div className="voces-grid" style={{ marginTop: '2.2rem' }}>
          <div className="body">
            <p>En nüvo no usamos rastreadores publicitarios ni vendemos información de quienes visitan el sitio. Solo guardamos en tu navegador tus preferencias básicas de reproducción y cookies.</p>
            <p>Si deseas revisar cómo manejamos los proyectos de recreación de voz, también puedes consultar nuestra política ética dedicada o escribirnos directamente.</p>
            <ul className="slashes" style={{ marginBottom: '1.8rem' }}>
              <li>Sin rastreo publicitario</li>
              <li>Caché local rápida</li>
              <li>Contenido protegido</li>
            </ul>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '.8rem' }}>
              <a className="btn btn-w" href="#politica-etica">Política ética de voz</a>
              <a className="btn btn-ghost" href="#contacto">Contacto</a>
            </div>
          </div>

          <div className="policy">
            <h3>Detalle de <em>nuestras políticas</em></h3>
            <ol>
              <li>
                <span>
                  <strong>Cookies y almacenamiento local.</strong> Guardamos tu elección (`nuvo_cookies`) y preferencias de audio en `localStorage` para no volver a mostrarte el aviso ni reiniciar tu configuración.
                </span>
              </li>
              <li>
                <span>
                  <strong>Caché y rendimiento.</strong> El navegador almacena temporalmente tipografías, hojas de estilo e imágenes de vista previa para acelerar las visitas siguientes y reducir consumo de datos.
                </span>
              </li>
              <li>
                <span>
                  <strong>Reproducción en memoria.</strong> Los videos del portafolio se decodifican de forma temporal en memoria durante la reproducción; al cerrar o cambiar de vista se liberan automáticamente.
                </span>
              </li>
              <li>
                <span>
                  <strong>Propiedad intelectual.</strong> Todo el material de video, motion graphics y audio mostrado pertenece a nüvo y a sus clientes. No está permitida su descarga o redistribución sin permiso por escrito.
                </span>
              </li>
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
