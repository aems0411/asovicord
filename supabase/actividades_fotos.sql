-- Guarda un comentario por cada foto de actividad, en el mismo orden del arreglo fotos.
alter table actividades add column if not exists comentarios_fotos text[] not null default '{}';
