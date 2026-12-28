# Puesta en marcha del panel
1. Cree el proyecto en supabase.com con el correo de la asociación y active 2 pasos.
2. SQL Editor: pegue y ejecute `supabase/esquema.sql`.
   Después ejecute también `supabase/noticias.sql`, `supabase/publicaciones.sql` y `supabase/actividades_fotos.sql`.
   Si el proyecto ya estaba instalado, ejecute `supabase/publicaciones.sql` y `supabase/actividades_fotos.sql`.
3. Authentication: desactive el registro de usuarios nuevos ("Allow new users to sign up").
4. Authentication > Users > Add user: cree su usuario (contraseña larga).
5. SQL Editor, con su correo:
       insert into administradores select id from auth.users where email = 'SU_CORREO';
6. Project Settings > API: copie la URL y la clave anon/publishable en `publico/js/config.js`.
7. Publique la carpeta `publico` y entre a `SU-SITIO/admin.html`.

Notas: ocultar una actividad no borra sus fotos (quien tenga el enlace directo puede verlas);
si alguien retira su autorización, elimínela. Guarde copia de las fotos originales y revise
los límites y la pausa por inactividad del plan gratuito. Al editar actividades existentes,
agregue un comentario para cada foto; para fotos nuevas, escriba un comentario por línea en el mismo orden.
