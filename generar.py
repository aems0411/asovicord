"""Arma las páginas de publico/ con una sola plantilla. Uso: python generar.py
Para agregar una página: cree src/paginas/nombre.html y añádala en PAGINAS."""
# nombre: (título, página a la que regresa el botón Volver)
PAGINAS = {"index":("Inicio",None),"nosotros":("Nosotros","index"),"mision":("Misión","nosotros"),
 "vision":("Visión","nosotros"),"principios":("Principios","nosotros"),"gestion":("Gestión y transparencia","nosotros"),
 "que-hacemos":("Qué hacemos","index"),"actividades":("Actividades","index"),"proyectos":("Proyectos","index"),
 "donar":("Donar","index"),"noticias":("Noticias","index"),"publicaciones":("Publicaciones","index"),"contacto":("Contacto","index"),"privacidad":("Tratamiento de datos","index"),"404":("Página no encontrada",None)}
MENU = ["nosotros","que-hacemos","actividades","proyectos","publicaciones","noticias","contacto"]

base = open("src/plantilla.html", encoding="utf-8").read()
for nombre, (titulo, volver) in PAGINAS.items():
    menu = "".join(f'<a href="{m}.html"{" aria-current=page" if m == nombre else ""}>{PAGINAS[m][0]}</a>' for m in MENU)
    atras = f'<p class="caja pt-6"><a class="volver" href="{volver}.html">Volver a {PAGINAS[volver][0]}</a></p>' if volver else ""
    cuerpo = open(f"src/paginas/{nombre}.html", encoding="utf-8").read()
    html = base.replace("{titulo}", titulo).replace("{menu}", menu).replace("{cuerpo}", atras + cuerpo)
    open(f"publico/{nombre}.html", "w", encoding="utf-8").write(html)
