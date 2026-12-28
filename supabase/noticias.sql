-- Ejecutar en Supabase > SQL Editor, DESPUÉS de esquema.sql
create table noticias (id bigint generated always as identity primary key,
  fecha date, titulo text not null, resumen text not null default '',
  enlace text not null default '' check (enlace = '' or enlace like 'https://%'));
alter table noticias enable row level security;
create policy leer on noticias for select using (true);
create policy admin on noticias for all to authenticated using (es_admin()) with check (es_admin());

insert into noticias (fecha, titulo, resumen, enlace) values ('2026-12-21',
  'ASOVICORD y FURTET realizaron su encuentro navideño',
  'Chicanoticias reseñó la jornada del 19 de diciembre, con balance de gestión y asesoría jurídica.',
  'https://www.chicanoticias.com/2026/12/21/asovicord-victimas-vulnerables/');

insert into noticias (fecha, titulo, resumen, enlace) values
  ('2026-12-21', 'El Pulso del Tiempo: Segundo Gran Encuentro Navideño', 'Cubrimiento de la jornada de ASOVICORD y FURTET del 19 de diciembre, con actividades formativas, asesoría jurídica e informe de avances.', 'https://www.elpulsodeltiempo.co/segundo-gran-encuentro-navideno-de-las-organizaciones-asovicord-asociacion-de-victimas-del-departamento-de-cordoba-y-la-fundacion-raices-territorio-y-futuro-furtet/'),
  (null, 'Video en Instagram (1)', '', 'https://www.instagram.com/reel/DhOP3TEp4K_/'),
  (null, 'Video en Instagram (2)', '', 'https://www.instagram.com/reel/DhVI3kQhLt7/'),
  (null, 'Publicación en Instagram (1)', '', 'https://www.instagram.com/p/DhTDAVwJS49/'),
  (null, 'Publicación en Instagram (2)', '', 'https://www.instagram.com/p/DhStqlWG4Nc/'),
  (null, 'Publicación en Facebook (1)', '', 'https://www.facebook.com/share/p/1JzqLHNnWJ/'),
  (null, 'Publicación en Facebook (2)', '', 'https://www.facebook.com/share/1HQRS3LFdC/');
