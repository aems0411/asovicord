/* Trae fotos y actividades de Supabase. Si no está configurado o falla, se usa datos.js */
async function cargarRemoto() {
  if (!CONFIG.url) return;
  const pedir = async ruta => {
    const r = await fetch(`${CONFIG.url}/rest/v1/${ruta}`, { headers: { apikey: CONFIG.clave }, signal: AbortSignal.timeout(4000) });
    if (!r.ok) throw new Error(r.status);
    return r.json();
  };
  try {
    if (document.getElementById("carrusel") || document.getElementById("lista-publicaciones")) {
      const fotos = await pedir("carrusel?select=src,pie,descripcion&order=creado.desc&limit=12");
      if (fotos.length) DATOS.fotos = fotos;
    }
    if (document.getElementById("lista-actividades"))
      DATOS.actividades = await pedir("actividades?select=*&visible=is.true&order=fecha.desc&limit=50");
    if (document.getElementById("lista-noticias"))
      DATOS.noticias = await pedir("noticias?select=*&order=fecha.desc.nullslast&limit=30");
  } catch (e) { console.warn("Supabase no disponible", e); }
}
