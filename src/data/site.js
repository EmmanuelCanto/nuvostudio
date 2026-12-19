/*
  ============================================================
  NÜVO — GUÍA RÁPIDA PARA EDITAR
  Este es el ÚNICO archivo que necesitan tocar para cambiar
  textos de relleno, precios, preguntas, perfiles y videos.
  Busca (Ctrl+F) el carácter "[" para encontrar todos los
  textos de relleno que deben reemplazar:
    [WhatsApp],
    [correo@agencia.com], [Ciudad], [Año], [Empresa o cliente], etc.
  Los enlaces de WhatsApp usan https://wa.me/520000000000
  (reemplacen 520000000000 por 52 + su número a 10 dígitos).
  Las escenas animadas marcadas "Ejemplo ilustrativo" no son
  resultados reales: cámbienlas cuando tengan datos propios.

  Archivos:
    Videos  -> carpeta public/videos/   (y escribe el nombre en `videos` abajo)
    CV PDF  -> carpeta public/cv/       (y escribe la ruta en `cvUrl` de cada fundador)
    Voces   -> carpeta public/audio/voz/ (ver content/guiones.md y scripts/README.md)
  ============================================================
*/

// Reemplaza 520000000000 por 52 + tu número a 10 dígitos
export const whatsappNumber = '520000000000';
export const whatsappUrl = 'https://wa.me/' + whatsappNumber;

export const contact = {
  whatsappLabel: '[WhatsApp]',          // texto que se muestra (ej. "+52 55 1234 5678")
  email: 'correo@agencia.com',          // correo real (para el enlace mailto:)
  emailLabel: '[correo@agencia.com]',   // texto que se muestra
  city: '[Ciudad]',
  year: '2026',                         // pie de página: © 2026 nüvo
};

export const titles = {
  home: 'nüvo — Estudio de edición de video',
  inicio: 'nüvo — Estudio de edición de video',
  servicios: 'Servicios · nüvo',
  edicion: 'Edición de video · nüvo',
  clientes: 'Clientes · nüvo',
  paquetes: 'Paquetes · nüvo',
  voces: 'Voces que regresan · nüvo',
  nosotros: 'Nosotros · nüvo',
  preguntas: 'Preguntas frecuentes · nüvo',
  contacto: 'Contacto · nüvo',
  'perfil-1': 'Emmanuel Canto · nüvo',
  politicas: 'Políticas de cookies, caché y privacidad · nüvo',
  'perfil-2': 'María José Hernández · nüvo',
};

// Barra de navegación
export const nav = [
  { href: '#inicio', label: 'Inicio' },
  { href: '#servicios', label: 'Servicios' },
  { href: '#paquetes', label: 'Paquetes' },
  { href: '#portafolio', label: 'Clientes' },
  { href: '#voces', label: 'Voces' },
  { href: '#nosotros', label: 'Nosotros' },
  { href: '#faq', label: 'Preguntas' },
];

// Ejemplo ilustrativo de la escena de marketing (no son datos reales)
export const review = { initials: '[N]', business: '[Tu negocio]' };

/* ---------- Servicios (página Servicios) ---------- */
export const services = [
  { n: '01', title: 'Edición de videos', desc: 'Cortes, ritmo, subtítulos animados, motion graphics, música y efectos. Tus grabaciones listas para TikTok, Reels y Shorts.', cta: 'Ver paquetes', href: '#paquetes' },
  { n: '02', title: 'Generación de videos con IA', desc: 'Escenas, imágenes y clips generados con IA para complementar tus grabaciones o contar una idea sin necesidad de grabar.', cta: 'Cotizar', href: '#contacto' },
  { n: '03', title: 'Generación de voces con IA', desc: 'Locuciones para tus videos y homenajes de voz, siempre con consentimiento y reglas claras.', cta: 'Ver voces', href: '#voces' },
  { n: '04', title: 'Creación de páginas web', desc: 'Landing pages y sitios rápidos, pensados para el celular y conectados a tu WhatsApp.', cta: 'Cotizar', href: '#contacto' },
  { n: '05', title: 'Paquetes personalizados', desc: 'Programación y publicación de contenido en tus redes, copies, diseño de posts y carruseles, y atención de comentarios y mensajes.', cta: 'Armar mi paquete', href: '#paquetes' },
];

/* ---------- Galería de videos ----------
   Dos formas de mostrar un video (usa una):
   - src: archivo propio en public/videos/, ej. src: "/videos/mi-video.mp4"
     (se reproduce solo, sin sonido, y con un toque se activa el sonido). Es la opción más ligera y bonita.
   - tiktok: el número del video de TikTok (el que viene en el enlace o en el código de "insertar",
     ej. tiktok.com/player/v1/7705079202566982933 -> tiktok: '7705079202566982933'). Muestra el reproductor de TikTok.
   Sin src ni tiktok se muestra el recuadro "[Sube aquí tu video]".
   cat: "curiosidades" | "poligonos" | "motion" | "camara"   (categorías de los filtros) */
export const videoTabs = [
  { f: 'all', label: 'Todos' },
  { f: 'curiosidades', label: 'Curiosidades' },
  { f: 'motion', label: 'Motion graphics' },
  { f: 'poligonos', label: 'Polígonos del Evangelio' },
  { f: 'camara', label: 'A cámara + motion' },
];
export const videos = [
  { title: 'Lluvia de peces', sub: 'Curiosidades · TikTok', cat: 'curiosidades', tiktok: '7705079202566982933' },
  { title: 'David vs. Goliat', sub: 'Polígonos del Evangelio · TikTok', cat: 'poligonos', tiktok: '7718117424834432277' },
  { title: 'Correo en vuelo', sub: 'Motion graphics · Horizontal 16:9', cat: 'motion', token: '=Ejd', poster: '/media/v1.jpg', wide: true },
  { title: 'Correo en vuelo (Vertical)', sub: 'Motion graphics · Reels / Shorts', cat: 'motion', token: '=Ijd', poster: '/media/v2.jpg' },
  { title: 'Miyamoto vs kojiro', sub: 'Motion graphics · Horizontal 16:9', cat: 'motion', token: '=Mjd', poster: '/media/v3.jpg', wide: true },
  { title: 'Motion Opus 5.5', sub: 'Motion graphics · Horizontal 16:9', cat: 'motion', token: '=Qjd', poster: '/media/v4.jpg', wide: true },
  { title: 'Solstereo', sub: 'Motion graphics · Reels / Shorts', cat: 'motion', token: '=Ujd', poster: '/media/v5.jpg' },
];

/* ---------- Video de la sección "Edición de video" ----------
   Hecho con Remotion (proyecto en video/nuvo-video). Lleva su propia voz
   (Richard la primera mitad, Daniela la segunda), efectos y subtítulos. */
export const edicionVideo = {
  token: '=Ajd',
  poster: '/media/v0.jpg',
};

/* ---------- Voces (archivos en public/audio/voz/) ----------
   Si los archivos no existen, la página muestra la animación muda de siempre. */
export const voices = {
  // Sección "Voces que regresan": audio original (paso 01) y voz clonada (paso 04).
  voces: {
    original: 'voz-entrada-original',
    clonada: 'voz-salida-clonada',
    // Texto que se escribe en el paso 02. Debe ser el mismo que dice la voz clonada (content/guiones.md, 2b).
    texto: 'Feliz cumpleaños, mi niña. Aunque ya no esté a tu lado, siempre estoy contigo.',
  },
};

/* ---------- Paquetes de edición ----------
   unit: precio por video (opcional). custom: tarjeta de cotización personalizada. */
export const packages = [
  { title: 'A tu ritmo', who: 'Una idea, un video. Nosotros lo editamos.', amount: '$450', per: 'por video',
    items: ['1 video editado de hasta 30 segundos.', 'Cortes, ritmo y transiciones.', 'Subtítulos animados.', 'Música y efectos de sonido.', 'Dos revisiones con ajustes.', 'Formato vertical listo para publicar.'],
    cta: 'Quiero mi video' },
  { title: 'Presencia', who: 'Dale espacio a tu contenido cada semana.', amount: '$1,760', per: 'al mes', unit: '$440 por video',
    items: ['4 videos editados de hasta 30 segundos.', 'Cortes, subtítulos, música y efectos.', 'Textos y elementos gráficos sencillos con el estilo de tu marca.', 'Una portada para cada video.', 'Dos revisiones con ajustes por video.', 'Entregas distribuidas durante el mes.'],
    cta: 'Quiero este paquete' },
  { title: 'Constancia', who: 'Más contenido, menos tiempo editando.', amount: '$3,360', per: 'al mes', unit: '$420 por video',
    items: ['8 videos editados de hasta 30 segundos.', 'Cortes, subtítulos, música y efectos.', 'Textos y elementos gráficos sencillos con el estilo de tu marca.', 'Una portada para cada video.', 'Dos revisiones con ajustes por video.', 'Entregas distribuidas durante el mes.'],
    cta: 'Quiero este paquete' },
  { title: 'Impulso', who: 'Tus ideas siguen. Nosotros seguimos editando.', amount: '$4,800', per: 'al mes', unit: '$400 por video', hl: true, flag: 'Mejor precio por video',
    items: ['12 videos editados de hasta 30 segundos.', 'Cortes, subtítulos, música y efectos.', 'Textos y elementos gráficos sencillos con el estilo de tu marca.', 'Una portada para cada video.', 'Dos revisiones con ajustes por video.', 'Entregas distribuidas durante el mes.'],
    cta: 'Quiero este paquete' },
];

export const customPackage = {
  title: 'A tu medida', who: 'Elige el contenido y el apoyo que necesitas.', amount: 'Cotización personalizada',
  intro: 'Arma tu paquete y agrega los servicios que te ayuden a llevar tu contenido más lejos:',
  items: ['Cantidad de videos a tu medida.', 'Redacción de copies para tus publicaciones.', 'Programación y publicación en tus redes.', 'Diseño de posts y carruseles.', 'Generación de imágenes o escenas con IA.', 'Animaciones y formatos adicionales.', 'Gestión de comunidad: atención de comentarios y mensajes.'],
  cta: 'Personalizar mi paquete',
  note: 'Cada servicio se cotiza según la cantidad de contenido, las redes y el nivel de atención que necesitas.',
};

// Condiciones (se muestran una sola vez, debajo de los paquetes)
export const packageTerms = [
  { k: 'Tú grabas, nosotros editamos.', v: 'Los paquetes de edición se trabajan con el material que nos compartes.' },
  { k: 'Entrega.', v: 'Primera versión en 1 a 3 días hábiles por video, una vez recibido el material completo y confirmado el anticipo. En paquetes mensuales acordamos un calendario de entregas.' },
  { k: 'Revisiones.', v: 'Dos revisiones incluidas por video. En cada revisión puedes reunir varios ajustes. A partir de la tercera, los cambios tienen un costo adicional.' },
  { k: 'Pagos.', v: '50% para comenzar y 50% antes de entregar los archivos finales. En los planes mensuales, acordamos cómo se distribuyen los pagos y las entregas.' },
  { k: 'Aparte.', v: 'Los videos de mayor duración, las animaciones complejas y el contenido generado con IA se cotizan por separado.' },
];

/* ---------- Precios "desde" ---------- */
export const prices = [
  { title: 'Motion graphics', amount: '$2,500', desc: 'Por video de 30 segundos. Animación, música y efectos.',
    items: ['Edición de TikTok, Reels y Shorts', 'Reels y anuncios', 'Explainers', 'Subtítulos'], cta: 'Cotizar video' },
  { title: 'Voces que regresan', amount: '$1,800', desc: 'Mensaje de voz breve. Video homenaje se cotiza aparte.', hl: true, flag: 'Hecho con respeto',
    items: ['Mensaje de voz', 'Audio de recuerdo', 'Consentimiento por escrito'], cta: 'Platicar sin compromiso' },
  { title: 'Página web', amount: '$6,000', desc: 'Landing page para tu negocio, adaptada a celular.',
    items: ['Landing pages', 'Sitios completos', 'Menús digitales'], cta: 'Cotizar página' },
];

/* ---------- Preguntas frecuentes ---------- */
export const faq = [
  { q: '¿Quién debe autorizar la recreación de una voz?',
    a: 'Los familiares más cercanos o herederos de la persona fallecida. Antes de empezar firmamos con ellos un consentimiento sencillo por escrito. Si hay desacuerdo en la familia o no podemos confirmar la autorización, no realizamos el proyecto.' },
  { q: '¿Qué pasa con los audios que les comparto?',
    a: 'Se usan solo para tu proyecto. No los compartimos con nadie y, después de la entrega, los eliminamos junto con el modelo de voz si así lo solicitas. El resultado final es de la familia.' },
  { q: '¿Qué necesitan para recrear una voz?',
    a: 'Notas de voz, videos o grabaciones donde se escuche claramente a la persona. Entre más limpio el audio, mejor el resultado. Revisamos tu material sin costo y te decimos con honestidad si es suficiente.' },
  { q: '¿Pueden usar la voz para una llamada o para hacerse pasar por alguien?',
    a: 'No. Nunca usamos una voz para suplantar, engañar o cometer fraude, y rechazamos cualquier solicitud de ese tipo. Este servicio existe únicamente como homenaje y recuerdo familiar.' },
  { q: '¿Ustedes graban o crean el contenido?',
    a: 'No: somos editores. Tú grabas y decides qué decir; nosotros nos encargamos de que se vea y se escuche increíble, con cortes, subtítulos, motion graphics, música y efectos.' },
  { q: '¿Qué necesito mandar para editar un video?',
    a: 'Tus clips tal como los grabaste (de preferencia en vertical), el audio si lo grabaste aparte, y una idea de lo que quieres decir. Si tienes dudas de cómo grabar, te damos recomendaciones sencillas.' },
  { q: '¿Cuánto tarda un video o una página web?',
    a: 'Como referencia: un video de 30 segundos, de 5 a 7 días hábiles; una landing page, de 1 a 2 semanas. Te confirmamos la fecha exacta en la propuesta.' },
  { q: '¿Cómo se paga?',
    a: 'Normalmente 50% de anticipo y 50% contra entrega, por transferencia. [Confirma aquí tus formas de pago y si emites factura].' },
];

/* ---------- Fundadores / perfiles (CV) ----------
   Cada perfil muestra solo su correo personal (email). El WhatsApp es uno solo, el de la
   empresa (whatsappNumber, arriba), y aparece en la sección Contacto.
   cvUrl: "" muestra la nota "(reemplaza con el enlace a tu PDF)"; cvUrl: null oculta el botón.
          Con cvUrl: "/cv/mi-cv.pdf" el botón "Descargar CV" descarga el archivo
          (ponlo en la carpeta public/cv/). */
export const founders = [
  {
    id: 'perfil-1',
    counter: 'P1',
    ini: 'EC',
    name: 'Emmanuel Canto',
    role: 'Motion Design & Edición de video',          // tarjeta y pie del CV
    roleParts: ['Motion Design', 'Edición de video'],   // título del CV: "Motion Design <y> Edición de video"
    cofounder: 'Cofundador de nüvo.',
    email: 'emmanuel-canto@hotmail.com',
    bio: 'Ingeniero de software y editor de video. Después de cinco años desarrollando sitios y sistemas web, hoy combino ese lado técnico con la edición: motion graphics, subtítulos animados y diseño de sonido para videos que se entienden a la primera. Edito los videos de mi propio perfil de TikTok y del canal Polígonos del Evangelio.',
    cvUrl: null,   // null = sin botón de CV
    // Curva de trayectoria (3 etapas). yr / nm / sub son los textos; sub es opcional.
    career: [
      { yr: '2019', nm: 'Desarrollo web', sub: 'Sitios y sistemas a la medida' },
      { yr: '2026', nm: 'TikTok y Polígonos' },
      { yr: '2026 — HOY', nm: 'nüvo' },
    ],
    experience: [
      { when: '2026 — Actualidad', title: 'Cofundador · Motion Design & Edición de video', org: 'nüvo',
        desc: 'Edición de videos para redes: cortes y ritmo, motion graphics, subtítulos animados, diseño de sonido y homenajes de voz.' },
      { when: '2026 — Actualidad', title: 'Creador y editor', org: 'Perfil propio de TikTok',
        desc: 'Videos de curiosidades de principio a fin: guion, edición, motion graphics, subtítulos y sonido.' },
      { when: '2026 — Actualidad', title: 'Editor de video', org: 'Polígonos del Evangelio',
        desc: 'Edición de las historias del canal: ritmo, subtítulos animados, efectos y diseño de sonido.' },
      { when: '2019 — 2026', title: 'Desarrollador Full Stack', org: 'Fidelis Marketing Group, Winjet, Hospital Internacional, Haitek',
        desc: 'Cinco años creando sitios y sistemas web con Laravel, React y Python: la base técnica de las páginas que hacemos en nüvo.' },
    ],
    education: [
      { when: '2018 — 2021', title: 'Lic. en Ingeniería y Desarrollo de Software', org: 'Universidad Interamericana para el Desarrollo' },
      { when: '2015 — 2018', title: 'Técnico en Programación', org: 'CBTis' },
      { when: '2026', title: 'Foundations: Data, Data, Everywhere', org: 'Google · Coursera' },
    ],
    skills: ['Motion graphics', 'Edición de video', 'Subtítulos animados', 'Clonación de voz ética', 'Guion para redes', 'Diseño de sonido'],
    tools: ['CapCut', 'Premiere Pro', 'DaVinci Resolve'],
  },
  {
    id: 'perfil-2',
    counter: 'P2',
    ini: 'MJ',
    name: 'María José Hernández',
    role: 'Social Media & Estrategia digital',
    roleParts: ['Social Media', 'Estrategia digital'],
    cofounder: 'Cofundadora de nüvo.',
    email: 'mariajosehernandezangulo@gmail.com',
    bio: 'Licenciada en Mercadotecnia y Publicidad, con más de seis años gestionando redes sociales, comunidades y campañas en Meta Ads para marcas de distintos sectores. En nüvo me encargo de que cada video conecte con su público: estrategia, copys, métricas y la atención cercana a cada cliente.',
    cvUrl: null,
    career: [
      { yr: '2019', nm: 'Community manager', sub: 'Marcas de distintos sectores' },
      { yr: '2025', nm: 'Magni Digital', sub: 'Social Media y Marketing' },
      { yr: '2026 — HOY', nm: 'nüvo' },
    ],
    experience: [
      { when: '2026 — Actualidad', title: 'Cofundadora · Social Media & Estrategia digital', org: 'nüvo',
        desc: 'Estrategia y seguimiento de cada proyecto, copys, reportes de resultados y atención a clientes.' },
      { when: 'Ago 2025 — Jul 2026', title: 'Gerente de Marketing', org: 'Magni Digital',
        desc: 'Coordinación de la cartera de clientes y del equipo creativo; estrategia de redes en Instagram, Facebook y LinkedIn, calendarios mensuales y reportes de alcance y engagement.' },
      { when: 'Feb — Ago 2025', title: 'Social Media Manager', org: 'Magni Digital',
        desc: 'Programación y publicación en Meta Business Suite, edición de reels, redacción de copys y community management.' },
      { when: 'Jul — Sep 2025', title: 'Editora de contenido', org: 'Concepto Creativo',
        desc: 'Creación y edición de material gráfico para reels, posts y stories.' },
      { when: '2019 — 2025', title: 'Community manager y creadora de contenido', org: 'Petky, Huellitas, Winjet, Moët, Transcaribe y más',
        desc: 'Parrillas de contenido, copys persuasivos, campañas en Meta Ads con reportes por cliente, y fotografía y video de principio a fin.' },
    ],
    education: [
      { when: '2019 — 2023', title: 'Lic. en Mercadotecnia y Publicidad', org: 'Universidad Mesoamericana de San Agustín, Mérida' },
      { when: '2022 — 2023', title: 'Servicio social en investigación de mercado', org: 'Centro de Desarrollo de Negocios, UADY' },
    ],
    skills: ['Social media management', 'Community management', 'Estrategia de contenido', 'Copywriting', 'Meta Ads', 'Edición de reels', 'Análisis de métricas', 'Investigación de mercado'],
    tools: ['Meta Business Suite', 'Meta Ads Manager', 'CapCut', 'Photoshop', 'Illustrator', 'Canva', 'Notion', 'Trello', 'HubSpot', 'Semrush'],
  },
];
