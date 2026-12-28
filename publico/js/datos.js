/* CONTENIDO EDITABLE. Cambie este archivo para actualizar la página.
   Fase siguiente: estos mismos campos vendrán de Supabase (panel de administración). */
const DATOS = {
  // Cambie a false para activar el enlace de producción después de probar.
  modoPruebasWompi: true,
  enlaceWompiPruebas: "https://checkout.wompi.co/l/test_VPOS_agLgRn",
  enlaceWompiProduccion: "https://checkout.wompi.co/l/VPOS_Z7AdvK",

  // Carrusel (1600x900). Para cambiar una foto, sobrescriba el archivo con el mismo nombre.
  fotos: [
    { src: "img/carrusel/1.jpg", completa: "img/publicaciones/1.jpg", pie: "Alianzas por la educación y el emprendimiento", descripcion: "ASOVICORD y sus aliados impulsan oportunidades de educación, formación y emprendimiento para las víctimas." },
    { src: "img/carrusel/2.jpg", completa: "img/publicaciones/2.jpg", pie: "Construyendo oportunidades", descripcion: "Presentación institucional sobre la asociación, su labor y el acompañamiento a las familias de Córdoba." },
    { src: "img/carrusel/3.jpg", completa: "img/publicaciones/3.jpg", pie: "Nuestra identidad", descripcion: "Símbolos y valores de ASOVICORD: dignidad, reparación y construcción de paz." },
    { src: "img/carrusel/4.jpg", completa: "img/publicaciones/4.jpg", pie: "Tus derechos: solicita por escrito", descripcion: "Recomendaciones para dejar constancia de las solicitudes y facilitar su seguimiento." },
    { src: "img/carrusel/5.jpg", completa: "img/publicaciones/5.jpg", pie: "Contexto territorial", descripcion: "Una mirada a Córdoba, su diversidad y el potencial de sus comunidades." },
    { src: "img/carrusel/6.jpg", completa: "img/publicaciones/6.jpg", pie: "Portafolio de programas y servicios", descripcion: "Resumen de los servicios de orientación jurídica, atención psicosocial, formación y fortalecimiento comunitario." }
  ],

  // Actividades. Fotos de 1200x900. "video": pegue el enlace completo (YouTube, Facebook o .mp4).
  actividades: [{
    fecha: "2026-12-19",
    titulo: "Presentación del informe de avances 2026",
    texto: "En el marco del Segundo Gran Encuentro Navideño, ASOVICORD y la Fundación FURTET compartieron con las familias el balance de los avances alcanzados durante 2026.",
    fotos: [],
    video: ""
  }, {
    fecha: "2026-12-19",
    titulo: "Jornada formativa y recreativa para las familias",
    texto: "Espacio de integración con actividades formativas y recreativas para las familias participantes, realizado junto a la Fundación FURTET durante el Segundo Gran Encuentro Navideño.",
    fotos: [1,2,3].map(n => `img/actividades/2026-12-19/${n}.jpg`),
    comentarios_fotos: [
      "La comunidad se reúne para compartir el encuentro navideño de ASOVICORD y FURTET.",
      "Familias participan en una jornada de integración y actividades recreativas.",
      "Entrega de detalles a las personas asistentes durante la celebración."
    ],
    video: ""
  }, {
    fecha: "2026-12-19",
    titulo: "Asesoría jurídica para las familias asistentes",
    texto: "Durante el encuentro se brindó orientación jurídica a las personas asistentes, acercándolas a información y rutas para la defensa de sus derechos.",
    fotos: [
      "img/asesoria%20juridica1.jpeg",
      "img/asesoria%20juridica2.jpeg",
      "img/asesoria%20juridica3.jpeg"
    ],
    comentarios_fotos: [
      "Familias participan en el espacio de orientación jurídica.",
      "Jornada de asesoría y acompañamiento a la comunidad.",
      "Encuentro comunitario para informar y orientar a las familias."
    ],
    video: ""
  }],

  // Noticias de ejemplo local; con Supabase se publican desde el panel
  noticias: [{ fecha: "2026-12-21", titulo: "ASOVICORD y FURTET realizaron su encuentro navideño",
    resumen: "Chicanoticias reseñó la jornada del 19 de diciembre, con balance de gestión y asesoría jurídica.",
    enlace: "https://www.chicanoticias.com/2026/12/21/asovicord-victimas-vulnerables/" },
  { fecha: "2026-12-21", titulo: "El Pulso del Tiempo: Segundo Gran Encuentro Navideño", resumen: "Cubrimiento de la jornada de ASOVICORD y FURTET del 19 de diciembre, con actividades formativas, asesoría jurídica e informe de avances.", enlace: "https://www.elpulsodeltiempo.co/segundo-gran-encuentro-navideno-de-las-organizaciones-asovicord-asociacion-de-victimas-del-departamento-de-cordoba-y-la-fundacion-raices-territorio-y-futuro-furtet/" },
  { fecha: "", titulo: "Video en Instagram (1)", resumen: "", enlace: "https://www.instagram.com/reel/DhOP3TEp4K_/" },
  { fecha: "", titulo: "Video en Instagram (2)", resumen: "", enlace: "https://www.instagram.com/reel/DhVI3kQhLt7/" },
  { fecha: "", titulo: "Publicación en Instagram (1)", resumen: "", enlace: "https://www.instagram.com/p/DhTDAVwJS49/" },
  { fecha: "", titulo: "Publicación en Instagram (2)", resumen: "", enlace: "https://www.instagram.com/p/DhStqlWG4Nc/" },
  { fecha: "", titulo: "Publicación en Facebook (1)", resumen: "", enlace: "https://www.facebook.com/share/p/1JzqLHNnWJ/" },
  { fecha: "", titulo: "Publicación en Facebook (2)", resumen: "", enlace: "https://www.facebook.com/share/1HQRS3LFdC/" }],

  lineas: ["Defensa de derechos y acceso a la justicia","Atención psicosocial y fortalecimiento comunitario",
    "Desarrollo económico y emprendimiento","Educación y formación","Salud integral y bienestar",
    "Desarrollo rural y seguridad alimentaria","Acceso a tierras","Participación ciudadana e incidencia","Cooperación y gestión institucional"],

  // [nombre, beneficiarios, presupuesto estimado]
  proyectos: [
    ["Centro Integral para las Víctimas","187 familias","$1.500.000.000"],
    ["Desarrollo agropecuario y seguridad alimentaria","200 familias","$3.200.000.000"],
    ["Escuela de Emprendimiento y Economía Solidaria","500 personas","$850.000.000"],
    ["Empleo para la inclusión social","400 personas","$900.000.000"],
    ["Salud mental y recuperación psicosocial","600 personas","$1.100.000.000"],
    ["Educación para la transformación social","350 estudiantes","$1.000.000.000"],
    ["Mujer, Familia y Desarrollo","300 mujeres","$700.000.000"],
    ["Juventud para la Paz","250 jóvenes","$650.000.000"],
    ["Adulto Mayor con Dignidad","250 personas","$500.000.000"],
    ["Memoria histórica y construcción de paz","Comunidades de Córdoba","$800.000.000"],
    ["Vivienda digna","Según convocatoria","Variable"],
    ["Fortalecimiento institucional","La asociación","$600.000.000"]
  ]
};
