/* Primero intenta traer el contenido de Supabase y luego pinta la página */
cargarRemoto().finally(() => {
/* Pinta en la página el contenido de datos.js. Normalmente no necesita editarse. */
const $ = id => document.getElementById(id);

// Crea un elemento. Usa textContent, así ningún texto se ejecuta como código.
function el(tag, clase = "", texto = "") {
  const e = document.createElement(tag);
  e.className = clase; e.textContent = texto;
  return e;
}

/* Videos: reconoce el enlace. Si no lo reconoce (otra plataforma o dirección nueva),
   muestra un enlace para verlo, así la página no se rompe. */
function crearVideo(url, titulo) {
  const clase = "block w-full max-w-xl aspect-video mt-3";
  const yt = url.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|shorts\/|embed\/))([\w-]{11})/);
  const fb = /^https:\/\/(www\.)?facebook\.com\/.+\/videos\//.test(url);
  if (yt || fb) {
    const v = el("iframe", clase);
    v.src = yt ? "https://www.youtube-nocookie.com/embed/" + yt[1]
               : "https://www.facebook.com/plugins/video.php?href=" + encodeURIComponent(url);
    v.title = titulo; v.loading = "lazy"; v.allowFullscreen = true;
    return v;
  }
  if (url.endsWith(".mp4")) {
    const v = el("video", clase); v.src = url; v.controls = true; v.preload = "none";
    return v;
  }
  const l = el("a", "enlace block mt-3", "Ver video"); l.href = url;
  return l;
}

/* Carrusel: flechas, puntos, pausa y avance automático cada 5 s */
if ($("carrusel")) {
  let actual = 0;
  let activo = !matchMedia("(prefers-reduced-motion: reduce)").matches;
  const img = el("img", "w-full h-full object-cover");
  $("carrusel").append(img);
  const puntos = DATOS.fotos.map((f, n) => {
    const p = el("button", "w-3 h-3 rounded-full");
    p.setAttribute("aria-label", "Ver foto " + (n + 1));
    p.onclick = () => mostrar(n);
    $("puntos").append(p);
    return p;
  });
  function mostrar(n) {
    actual = (n + DATOS.fotos.length) % DATOS.fotos.length;
    img.src = DATOS.fotos[actual].src;
    img.alt = $("pie").textContent = DATOS.fotos[actual].pie;
    puntos.forEach((p, k) => p.style.background = k === actual ? "#fbbf24" : "#64748b");
  }
  const rotulo = () => $("pausa").textContent = activo ? "Pausar" : "Reproducir";
  $("ant").onclick = () => mostrar(actual - 1);
  $("sig").onclick = () => mostrar(actual + 1);
  $("pausa").onclick = () => { activo = !activo; rotulo(); };
  setInterval(() => { if (activo) mostrar(actual + 1); }, 5000);
  mostrar(0); rotulo();
}

/* Cada bloque se ejecuta solo en la página que tiene su contenedor */
if ($("lista-lineas")) DATOS.lineas.forEach(t => $("lista-lineas").append(el("li", "border-t-2 border-verde py-3 font-semibold", t)));

/* Actividades: de la más reciente a la más antigua */
if ($("lista-actividades")) [...DATOS.actividades].sort((a, b) => b.fecha.localeCompare(a.fecha)).forEach(a => {
  const art = el("article", "actividad-card mx-auto w-full max-w-5xl rounded-2xl border border-verde/20 bg-white p-5 text-left shadow-md transition hover:-translate-y-1 hover:shadow-lg sm:p-7");
  const fecha = new Date(a.fecha + "T12:00").toLocaleDateString("es-CO", { dateStyle: "long" });
  art.append(el("h3", "text-azul", a.titulo), el("p", "text-sm font-semibold text-verde", fecha));
  if (a.texto) art.append(el("p", "mt-3 max-w-prose leading-relaxed text-slate-700", a.texto));

  if (a.fotos.length) {
    const carrusel = el("div", "actividad-carrusel relative mx-auto mt-6 aspect-[4/3] w-full overflow-hidden rounded bg-slate-900");
    carrusel.setAttribute("role", "region");
    carrusel.setAttribute("aria-roledescription", "carrusel");
    carrusel.setAttribute("aria-label", "Fotos de " + a.titulo);
    const imagen = el("img", "w-full h-full object-cover");
    const comentario = el("p", "actividad-comentario");
    const puntos = el("div", "flex justify-center gap-3 mt-3");
    const comentarios = a.fotos.map((_, indiceFoto) => a.comentarios_fotos?.[indiceFoto] || "");
    let actual = 0;
    const mostrar = n => {
      actual = (n + a.fotos.length) % a.fotos.length;
      imagen.src = a.fotos[actual];
      imagen.alt = `${a.titulo} - foto ${actual + 1}`;
      comentario.textContent = comentarios[actual];
      puntos.querySelectorAll("button").forEach((punto, indicePunto) => {
        punto.setAttribute("aria-pressed", String(indicePunto === actual));
        punto.style.background = indicePunto === actual ? "#fbbf24" : "#64748b";
      });
    };
    carrusel.append(imagen, comentario);
    if (a.fotos.length > 1) {
      const anterior = el("button", "control actividad-control actividad-control--anterior", "❮");
      anterior.type = "button";
      anterior.setAttribute("aria-label", "Foto anterior de " + a.titulo);
      anterior.onclick = () => mostrar(actual - 1);
      const siguiente = el("button", "control actividad-control actividad-control--siguiente", "❯");
      siguiente.type = "button";
      siguiente.setAttribute("aria-label", "Foto siguiente de " + a.titulo);
      siguiente.onclick = () => mostrar(actual + 1);
      carrusel.append(anterior, siguiente);
      a.fotos.forEach((_, indiceFoto) => {
        const punto = el("button", "w-3 h-3 rounded-full");
        punto.type = "button";
        punto.setAttribute("aria-label", `Ver foto ${indiceFoto + 1} de ${a.titulo}`);
        punto.onclick = () => mostrar(indiceFoto);
        puntos.append(punto);
      });
      art.append(carrusel, puntos);
    } else art.append(carrusel);
    mostrar(0);
  }

  if (a.video) art.append(crearVideo(a.video, a.titulo));
  $("lista-actividades").append(art);
});

if ($("lista-proyectos")) DATOS.proyectos.forEach(([nombre, quienes, valor, icono]) => {
  const fila = el("div", "grid md:grid-cols-4 gap-1 border-t border-verde/30 py-3");
  const titulo = el("div", "flex items-center gap-3 md:col-span-2");
  const ilustracion = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  ilustracion.setAttribute("width", "44");
  ilustracion.setAttribute("height", "44");
  ilustracion.setAttribute("viewBox", "0 0 48 48");
  ilustracion.setAttribute("aria-hidden", "true");
  const uso = document.createElementNS("http://www.w3.org/2000/svg", "use");
  uso.setAttribute("href", `img/proyectos.svg#${icono}`);
  uso.setAttributeNS("http://www.w3.org/1999/xlink", "xlink:href", `img/proyectos.svg#${icono}`);
  ilustracion.append(uso);
  titulo.append(ilustracion, el("strong", "", nombre));
  fila.append(titulo, el("span", "", quienes), el("span", "md:text-right", valor));
  $("lista-proyectos").append(fila);
});

/* Donaciones: el pago ocurre en Wompi; aquí no se piden datos de tarjetas */
if ($("zona-donar")) {
  const enPruebas = DATOS.modoPruebasWompi;
  const enlace = enPruebas ? DATOS.enlaceWompiPruebas : DATOS.enlaceWompiProduccion;
  const boton = el("a", "inline-block mt-4 bg-white text-verde font-semibold px-6 py-3 rounded",
    enPruebas ? "Probar donación con Wompi" : "Donar con Wompi");
  if (enlace) {
    boton.href = enlace; boton.target = "_blank"; boton.rel = "noopener";   // abre la pasarela aparte
  } else {
    boton.setAttribute("aria-disabled", "true"); boton.classList.add("opacity-60");
  }
  const mensaje = enPruebas
    ? "Modo de pruebas activo: Wompi simula el pago; no se realiza un cobro real."
    : enlace ? "El pago se abre en la página segura de Wompi."
      : "Las donaciones en línea aún no están activas.";
  $("zona-donar").append(el("p", "", mensaje), boton);
}

/* Publicaciones: imágenes informativas, sin abrir un enlace al hacer clic */
if ($("lista-publicaciones")) DATOS.fotos.forEach(f => {
  const tarjeta = el("article", "publicacion-card text-center");
  const i = el("img", "mx-auto w-full aspect-square object-contain rounded");
  i.src = f.completa || f.src; i.alt = f.pie; i.loading = "lazy";
  tarjeta.append(i, el("h3", "mt-4 text-azul", f.pie));
  if (f.descripcion) tarjeta.append(el("p", "mx-auto max-w-prose text-sm", f.descripcion));
  $("lista-publicaciones").append(tarjeta);
});
/* Noticias: resumen, detalle desplegable, fotografía acreditada y enlace a la fuente */
if ($("lista-noticias")) [...DATOS.noticias].sort((a, b) => (b.fecha || "").localeCompare(a.fecha || "")).forEach(n => {
  const art = el("article", n.imagen
    ? "publicacion-card grid gap-5 md:grid-cols-2"
    : "publicacion-card");
  const contenido = el("div", "space-y-3");
  if (n.imagen) {
    const figura = el("figure", "space-y-2");
    const imagen = el("img", "h-72 w-full rounded object-cover bg-white");
    imagen.src = n.imagen;
    imagen.alt = "Fotografía de " + n.titulo;
    imagen.loading = "lazy";
    imagen.decoding = "async";
    figura.append(imagen);
    if (n.creditoImagen) {
      const credito = el("figcaption", "mt-2 text-sm text-slate-600", "Crédito de imagen: ");
      const enlaceCredito = n.creditoEnlace || n.enlace;
      if (enlaceCredito.startsWith("https://")) {
        const fuente = el("a", "enlace", n.creditoImagen);
        fuente.href = enlaceCredito; fuente.target = "_blank"; fuente.rel = "noopener";
        credito.append(fuente);
      } else credito.append(n.creditoImagen);
      figura.append(credito);
    }
    art.append(figura);
  }
  contenido.append(el("h3", "", n.titulo),
    el("p", "text-azul", n.fecha ? new Date(n.fecha + "T12:00").toLocaleDateString("es-CO", { dateStyle: "long" }) : ""),
    el("p", "max-w-prose", n.resumen));
  if (n.texto) {
    const detalle = el("details", "max-w-prose");
    detalle.append(el("summary", "font-semibold text-azul underline", "Leer la nota completa"),
      el("p", "mt-3 leading-relaxed text-slate-700", n.texto));
    contenido.append(detalle);
  }
  if (n.enlace.startsWith("https://")) {
    const l = el("a", "enlace inline-block mt-3", "Leer en la fuente"); l.href = n.enlace; l.target = "_blank"; l.rel = "noopener";
    contenido.append(l);
  }
  art.append(contenido);
  $("lista-noticias").append(art);
});
if ($("copiar")) $("copiar").onclick = () => navigator.clipboard.writeText($("cuenta").textContent)
  .then(() => $("copiar").textContent = "Número copiado")
  .catch(() => $("copiar").textContent = "Selecciónelo y cópielo manualmente");
});
