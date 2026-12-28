// Colores y tipografías de la marca (tomados del logo)
module.exports = {
  content: ["./src/**/*.html", "./publico/admin.html", "./publico/js/*.js", "./generar.py"],
  theme: { extend: {
    colors: { verde: "#14612f", azul: "#163a70" },
    fontFamily: { titulo: ["Montserrat", "sans-serif"], texto: ["'Source Sans 3'", "sans-serif"] }
  } }
};
