-- Agrega descripciones a publicaciones existentes sin borrar su contenido.
alter table carrusel add column if not exists descripcion text not null default '';
