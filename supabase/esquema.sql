-- Ejecutar una sola vez en Supabase > SQL Editor
create table administradores (user_id uuid primary key references auth.users on delete cascade);
create table actividades (id bigint generated always as identity primary key,
  fecha date not null, titulo text not null, texto text not null default '',
  video text not null default '', enlace text not null default '',
  fotos text[] not null default '{}', comentarios_fotos text[] not null default '{}',
  visible boolean not null default true);
create table carrusel (id bigint generated always as identity primary key,
  src text not null, pie text not null default '', descripcion text not null default '',
  creado timestamptz not null default now());

create function es_admin() returns boolean language sql security definer set search_path = public
  as $$ select exists (select 1 from administradores where user_id = auth.uid()) $$;

-- Seguridad por filas: el público solo lee; solo los administradores escriben
alter table administradores enable row level security;  -- sin políticas: nadie la ve desde la web
alter table actividades enable row level security;
alter table carrusel enable row level security;
create policy leer on actividades for select using (visible or es_admin());
create policy admin on actividades for all to authenticated using (es_admin()) with check (es_admin());
create policy leer on carrusel for select using (true);
create policy admin on carrusel for all to authenticated using (es_admin()) with check (es_admin());

-- Fotos: solo JPG de máximo 2 MB
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
  values ('fotos', 'fotos', true, 2097152, '{image/jpeg}');
create policy fotos_admin on storage.objects for all to authenticated
  using (bucket_id = 'fotos' and es_admin()) with check (bucket_id = 'fotos' and es_admin());

insert into actividades (fecha, titulo, texto, enlace) values ('2026-12-19', 'Segundo Gran Encuentro Navideño',
  'Junto a la fundación FURTET: informe de avances 2026, actividades formativas y recreativas, y asesoría jurídica.',
  'https://www.chicanoticias.com/2026/12/21/asovicord-victimas-vulnerables/');
