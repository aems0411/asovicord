/* Panel. La protección real está en las políticas de supabase/esquema.sql */
const $ = id => document.getElementById(id);
const aviso = t => $("aviso").textContent = t;
const revisar = ({ data, error }) => { if (error) throw error; return data; };
let db;

// Ejecuta una acción, evita doble envío y muestra el resultado
async function hacer(boton, accion, ok) {
  if (boton) boton.disabled = true;
  aviso("Procesando…");
  try { await accion(); aviso(ok); } catch (e) { aviso("No se pudo: " + e.message); }
  if (boton) boton.disabled = false;
}

// Recorta al tamaño estándar y vuelve a crear el JPG (así se elimina la ubicación GPS)
async function subir(archivo, w, h, completa = false) {
  const img = await createImageBitmap(archivo);
  const c = Object.assign(document.createElement("canvas"), { width: w, height: h });
  const k = (completa ? Math.min : Math.max)(w / img.width, h / img.height);
  const ctx = c.getContext("2d");
  ctx.fillStyle = "#0f172a"; ctx.fillRect(0, 0, w, h);
  ctx.drawImage(img, (w - img.width * k) / 2, (h - img.height * k) / 2, img.width * k, img.height * k);
  const blob = await new Promise(r => c.toBlob(r, "image/jpeg", 0.82));
  const nombre = crypto.randomUUID() + ".jpg";
  revisar(await db.storage.from("fotos").upload(nombre, blob, { contentType: "image/jpeg", cacheControl: "31536000" }));
  return db.storage.from("fotos").getPublicUrl(nombre).data.publicUrl;
}
const borrarArchivos = async urls => {
  if (urls.length) revisar(await db.storage.from("fotos").remove(urls.map(u => u.split("/").pop())));
};

function fila(lista, texto, acciones) {
  const li = document.createElement("li");
  li.className = "flex flex-wrap gap-3 border-t py-2";
  li.append(Object.assign(document.createElement("span"), { textContent: texto, className: "mr-auto" }));
  for (const [rotulo, fn] of acciones)
    li.append(Object.assign(document.createElement("button"), { textContent: rotulo, className: "enlace", onclick: fn }));
  $(lista).append(li);
}
const eliminar = (tabla, id, fotos) => () => {
  if (confirm("¿Eliminar definitivamente?")) hacer(null, async () => {
    revisar(await db.from(tabla).delete().eq("id", id));
    await borrarArchivos(fotos); await listar();
  }, "Eliminado");
};

async function listar() {
  const fotos = revisar(await db.from("carrusel").select("*").order("creado", { ascending: false }));
  const actos = revisar(await db.from("actividades").select("*").order("fecha", { ascending: false }));
  const news = revisar(await db.from("noticias").select("*").order("fecha", { ascending: false }));
  $("l-noticia").textContent = "";
  news.forEach(n => fila("l-noticia", `${n.fecha ?? ""} ${n.titulo}`, [["Eliminar", eliminar("noticias", n.id, [])]]));
  $("l-carrusel").textContent = $("l-actividad").textContent = "";
  fotos.forEach(f => fila("l-carrusel", f.pie, [
    ["Editar", () => {
      const c = $("f-carrusel").elements;
      c.id.value = f.id; c.pie.value = f.pie; c.descripcion.value = f.descripcion || "";
      $("f-carrusel").scrollIntoView();
    }],
    ["Eliminar", eliminar("carrusel", f.id, [f.src])]
  ]));
  actos.forEach(a => fila("l-actividad", `${a.fecha} ${a.titulo} (${a.fotos.length} fotos)${a.visible ? "" : " [oculta]"}`, [
    ["Editar", () => {
      const f = $("f-actividad");
      for (const k of ["id", "titulo", "fecha", "texto", "video"]) f.elements[k].value = a[k];
      const comentariosActuales = $("comentarios-actuales");
      comentariosActuales.textContent = "";
      a.fotos.forEach((_, indice) => {
        const etiqueta = document.createElement("label");
        etiqueta.textContent = `Comentario para foto actual ${indice + 1}`;
        const campo = Object.assign(document.createElement("textarea"), {
          rows: 2, value: a.comentarios_fotos?.[indice] || ""
        });
        etiqueta.append(campo);
        comentariosActuales.append(etiqueta);
      });
      f.elements.visible.checked = a.visible; f.scrollIntoView();
    }],
    ["Eliminar", eliminar("actividades", a.id, a.fotos)]
  ]));
}

async function entrar() {
  $("acceso").hidden = true; $("zona").hidden = false;
  await hacer(null, listar, "");
}

function enviar(id, accion, ok) {
  $(id).onsubmit = e => {
    e.preventDefault();
    const f = e.target;
    hacer(e.submitter, async () => { await accion(f, f.elements); f.reset(); f.elements.id && (f.elements.id.value = ""); await listar(); }, ok);
  };
}
enviar("f-carrusel", async (f, c) => {
  const dato = { pie: c.pie.value, descripcion: c.descripcion.value };
  if (c.id.value) {
    revisar(await db.from("carrusel").update(dato).eq("id", c.id.value));
  } else {
    if (!c.foto.files.length) throw new Error("Seleccione una foto para la nueva publicación.");
    const src = await subir(c.foto.files[0], 1600, 900, true);
    revisar(await db.from("carrusel").insert({ ...dato, src }));
  }
}, "Publicación guardada");
$("f-carrusel").onreset = e => e.target.elements.id.value = "";
enviar("f-actividad", async (f, c) => {
  const dato = { titulo: c.titulo.value, fecha: c.fecha.value, texto: c.texto.value,
    video: c.video.value, visible: c.visible.checked };
  const textoComentariosNuevos = c.comentariosFotos.value.trim();
  const comentariosNuevos = textoComentariosNuevos
    ? textoComentariosNuevos.split(/\r?\n/).map(comentario => comentario.trim())
    : [];
  if (c.nuevas.files.length) {
    if (comentariosNuevos.length !== c.nuevas.files.length || comentariosNuevos.some(comentario => !comentario))
      throw new Error("Escriba un comentario por cada foto nueva, uno por línea.");
  } else if (c.comentariosFotos.value.trim()) {
    throw new Error("Seleccione fotos nuevas para guardar sus comentarios.");
  }
  const comentariosActuales = [...$("comentarios-actuales").querySelectorAll("textarea")]
    .map(comentario => comentario.value.trim());
  if (c.id.value && !c.reemplazar.checked && comentariosActuales.some(comentario => !comentario))
    throw new Error("Escriba un comentario para cada foto actual.");
  const nuevas = [];
  for (const a of c.nuevas.files) nuevas.push(await subir(a, 1200, 900));
  if (c.id.value) {
    const antes = revisar(await db.from("actividades").select("fotos").eq("id", c.id.value).single());
    revisar(await db.from("actividades").update({
      ...dato,
      fotos: c.reemplazar.checked ? nuevas : [...antes.fotos, ...nuevas],
      comentarios_fotos: c.reemplazar.checked
        ? comentariosNuevos.slice(0, nuevas.length)
        : [...comentariosActuales, ...comentariosNuevos.slice(0, nuevas.length)]
    }).eq("id", c.id.value));
    if (c.reemplazar.checked) await borrarArchivos(antes.fotos);
  } else revisar(await db.from("actividades").insert({ ...dato, fotos: nuevas, comentarios_fotos: comentariosNuevos.slice(0, nuevas.length) }));
}, "Actividad guardada");
enviar("f-noticia", async (f, c) => {
  revisar(await db.from("noticias").insert({ titulo: c.titulo.value, fecha: c.fecha.value,
    resumen: c.resumen.value, enlace: c.enlace.value }));
}, "Noticia publicada");
$("f-actividad").onreset = e => {
  e.target.elements.id.value = "";
  $("comentarios-actuales").textContent = "";
};

if (!CONFIG.url) aviso("Falta configurar Supabase en js/config.js");
else {
  db = supabase.createClient(CONFIG.url, CONFIG.clave, { auth: { storage: sessionStorage } });
  db.auth.getSession().then(({ data }) => data.session && entrar());
  $("acceso").onsubmit = e => {
    e.preventDefault();
    const c = e.target.elements;
    hacer(e.submitter, async () => {
      revisar(await db.auth.signInWithPassword({ email: c.email.value, password: c.password.value }));
      e.target.reset(); await entrar();
    }, "");
  };
  $("salir").onclick = async () => { await db.auth.signOut(); location.reload(); };
}
