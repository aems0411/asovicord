# Sitio web ASOVICORD

- `publico/`: **lo único que se publica** (arrastre esta carpeta a Netlify)
- `publico/js/datos.js`: fotos, videos, actividades, proyectos y enlace de Wompi
- `src/paginas/`: textos de cada página. `src/plantilla.html`: menú y pie comunes
- Después de editar `src/`: `python generar.py` y
  `npx tailwindcss@3 -i src/entrada.css -o publico/css/styles.css --minify`
- Fotos: use `optimizar.py` (instrucciones dentro). Publique solo fotos autorizadas.
- Seguridad: `publico/_headers` (lo aplica Netlify, no el servidor local).
  Active verificación en dos pasos en Netlify, Wompi, el dominio y el correo.
