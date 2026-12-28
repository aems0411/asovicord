"""Recorta y reduce una foto, y le quita datos ocultos como la ubicación GPS.
Requiere: pip install pillow
Carrusel:  python optimizar.py original.jpg publico/img/carrusel/1.jpg 1600 900
Actividad: python optimizar.py original.jpg publico/img/actividades/FECHA/1.jpg 1200 900"""
import sys
from PIL import Image, ImageOps
origen, destino, ancho, alto = sys.argv[1], sys.argv[2], int(sys.argv[3]), int(sys.argv[4])
foto = ImageOps.exif_transpose(Image.open(origen)).convert("RGB")
ImageOps.fit(foto, (ancho, alto)).save(destino, quality=80, optimize=True)
