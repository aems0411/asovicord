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
  noticias: [{ fecha: "2026-12-21", titulo: "ASOVICORD y FURTET fortalecen su trabajo con víctimas y comunidades vulnerables",
    resumen: "El Segundo Gran Encuentro Navideño reunió a líderes y aliados en una jornada de integración, formación y balance de gestión.",
    texto: "El sábado 19 de diciembre, ASOVICORD y la Fundación Raíces, Territorio y Futuro (FURTET) realizaron el Segundo Gran Encuentro Navideño. El espacio permitió a los líderes reafirmar su compromiso con el desarrollo social, comunitario, político y organizacional de las comunidades vulnerables y víctimas del conflicto armado en Córdoba. La jornada incluyó actividades formativas y lúdicas, rifas y almuerzo navideño; también se presentó el balance de avances de 2026 de una alianza social con más de diez años de trabajo.",
    imagen: "https://www.chicanoticias.com/wp-content/uploads/2026/12/WhatsApp-Image-2026-12-21-at-9.30.21-AM-e1797863991750.jpeg",
    creditoImagen: "ChicaNoticias",
    enlace: "https://www.chicanoticias.com/2026/12/21/asovicord-victimas-vulnerables/" },
  { fecha: "2026-12-21", titulo: "Encuentro navideño de ASOVICORD y FURTET: integración, orientación y talentos",
    resumen: "La jornada combinó asesoría jurídica, presentaciones culturales y reconocimiento a aliados que apoyan el trabajo comunitario.",
    texto: "Además de las actividades de integración y del informe de avances de 2026, las personas asociadas de ASOVICORD recibieron asesoría jurídica y disfrutaron de la presentación de talentos del programa Semilla de Talentos de FURTET. El encuentro también reconoció a aliados del sector público y privado por su aporte a la construcción del proyecto social en el departamento de Córdoba.",
    imagen: "https://www.elpulsodeltiempo.co/wp-content/uploads/2026/12/IMG-20261221-WA0087.jpg",
    creditoImagen: "El Pulso del Tiempo",
    enlace: "https://www.elpulsodeltiempo.co/segundo-gran-encuentro-navideno-de-las-organizaciones-asovicord-asociacion-de-victimas-del-departamento-de-cordoba-y-la-fundacion-raices-territorio-y-futuro-furtet/" },
  { fecha: "2026-12-21", titulo: "ASOVICORD y FURTET reafirman su compromiso con las víctimas de Córdoba",
    resumen: "Durante el Segundo Gran Encuentro Navideño, las organizaciones compartieron su balance de gestión y reconocieron a sus aliados.",
    texto: "ASOVICORD y FURTET reafirman su compromiso con las víctimas del conflicto armado en Córdoba. Durante el Segundo Gran Encuentro Navideño, ambas organizaciones presentaron un balance de su gestión durante 2026, realizaron actividades de integración comunitaria y reconocieron el aporte de sus aliados estratégicos del sector público y privado.",
    imagen: "https://www.chicanoticias.com/wp-content/uploads/2026/12/WhatsApp-Image-2026-12-21-at-9.30.21-AM-e1797863991750.jpeg",
    creditoImagen: "ChicaNoticias",
    creditoEnlace: "https://www.chicanoticias.com/2026/12/21/asovicord-victimas-vulnerables/",
    enlace: "https://www.instagram.com/reel/DhOP3TEp4K_/" },
  { fecha: "2026-12-24", titulo: "Navidad en el barrio Santa Fe con ASOVICORD y FURTET",
    resumen: "ASOVICORD y FURTET compartieron la alegría de la Navidad con familias, amigos y líderes de la comuna 3 de Montería.",
    texto: "La celebración se realizó en el barrio Santa Fe y destacó el aporte de sus familias y líderes al desarrollo social de las comunidades vulnerables de Córdoba. La publicación también comparte un mensaje de alegría y buenos deseos para la Navidad y el año 2027.",
    imagen: "img/actividades/2026-12-19/1.jpg", creditoImagen: "ASOVICORD",
    enlace: "https://www.instagram.com/reel/DhVI3kQhLt7/" },
  { fecha: "2026-12-23", titulo: "Publicación de ASOVICORD sobre la celebración navideña",
    resumen: "Familias y comunidad compartieron una jornada navideña en Montería.",
    imagen: "img/actividades/2026-12-19/2.jpg", creditoImagen: "ASOVICORD",
    enlace: "https://www.instagram.com/p/DhTDAVwJS49/" },
  { fecha: "2026-12-23", titulo: "Navidad en comunidad: alegría, resiliencia y solidaridad",
    resumen: "ASOVICORD y FURTET agradecen a sus aliados por acompañar la celebración navideña con las familias de Montería.",
    texto: "Damos gracias a Dios todopoderoso por permitirnos año tras año conservar la tradición de aportar un granito de arena, alegrando muchos corazones y llevándoles un mensaje de resiliencia y amor a las personas que más nos necesitan: nuestra niñez. ¡Dios bendiga a todos y cada uno de nuestros aliados por permitirnos seguir llenando de felicidad muchos hogares monterianos!",
    imagen: "img/actividades/2026-12-19/3.jpg", creditoImagen: "ASOVICORD",
    enlace: "https://www.instagram.com/p/DhStqlWG4Nc/" },
  { fecha: "", titulo: "ASOVICORD y FURTET realizaron el Segundo Gran Encuentro Navideño",
    resumen: "Con actividades formativas, recreativas y un balance de gestión, ambas organizaciones fortalecieron sus procesos sociales y comunitarios en Córdoba.",
    texto: "ASOVICORD, Asociación de Víctimas del Departamento de Córdoba, y la Fundación Raíces, Territorio y Futuro (FURTET) realizaron el Segundo Gran Encuentro Navideño el sábado 19 de diciembre. La jornada fue un espacio para fortalecer los procesos sociales y comunitarios que desarrollan en el departamento.",
    imagen: "https://www.elpulsodeltiempo.co/wp-content/uploads/2026/12/IMG-20261221-WA0087.jpg",
    creditoImagen: "El Pulso del Tiempo",
    creditoEnlace: "https://www.elpulsodeltiempo.co/segundo-gran-encuentro-navideno-de-las-organizaciones-asovicord-asociacion-de-victimas-del-departamento-de-cordoba-y-la-fundacion-raices-territorio-y-futuro-furtet/",
    enlace: "https://www.facebook.com/share/p/1JzqLHNnWJ/" },
  { fecha: "", titulo: "Celebración navideña en el barrio Santa Fe de Montería",
    resumen: "Niños, familias y líderes comunitarios se reunieron en un espacio de integración y solidaridad.",
    texto: "La alegría de compartir en comunidad fue protagonista de una celebración navideña en el barrio Santa Fe, comuna 3 de Montería, donde la Asociación ASOVICORD y la Fundación FURTET reunieron a niños, familias y líderes comunitarios en un espacio de integración y solidaridad.",
    imagen: "img/actividades/2026-12-19/1.jpg", creditoImagen: "ASOVICORD",
    enlace: "https://www.facebook.com/share/1HQRS3LFdC/" }],

  lineas: ["Defensa de derechos y acceso a la justicia","Atención psicosocial y fortalecimiento comunitario",
    "Desarrollo económico y emprendimiento","Educación y formación","Salud integral y bienestar",
    "Desarrollo rural y seguridad alimentaria","Acceso a tierras","Participación ciudadana e incidencia","Cooperación y gestión institucional"],

  // [nombre, beneficiarios, presupuesto estimado]
  proyectos: [
    ["Centro Integral para las Víctimas","187 familias","$1.500.000.000","centro-integral"],
    ["Desarrollo agropecuario y seguridad alimentaria","200 familias","$3.200.000.000","agropecuario"],
    ["Escuela de Emprendimiento y Economía Solidaria","500 personas","$850.000.000","emprendimiento"],
    ["Empleo para la inclusión social","400 personas","$900.000.000","empleo"],
    ["Salud mental y recuperación psicosocial","600 personas","$1.100.000.000","salud-mental"],
    ["Educación para la transformación social","350 estudiantes","$1.000.000.000","educacion"],
    ["Mujer, Familia y Desarrollo","300 mujeres","$700.000.000","familia"],
    ["Juventud para la Paz","250 jóvenes","$650.000.000","juventud"],
    ["Adulto Mayor con Dignidad","250 personas","$500.000.000","adulto-mayor"],
    ["Memoria histórica y construcción de paz","Comunidades de Córdoba","$800.000.000","memoria-paz"],
    ["Vivienda digna","Según convocatoria","Variable","vivienda"],
    ["Fortalecimiento institucional","La asociación","$600.000.000","institucional"]
  ]
};
