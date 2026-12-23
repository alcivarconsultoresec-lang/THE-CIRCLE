# THE CIRCLE

Plataforma de comunidad privada +18, nacida en Santiago de Chile. La experiencia pública presenta el propósito y el proceso de incorporación; el espacio de miembros requiere invitación individual.

## Tecnología

- React 19, TypeScript, Vite y React Router.
- Vercel Functions para incorporación, administración y comunidad.
- Vercel Blob privado para solicitudes, perfiles, publicaciones, comentarios, invitaciones e imágenes.
- AES-256-GCM para registros JSON; sesiones firmadas HMAC-SHA256 en cookie HttpOnly, Secure y SameSite=Lax.

## Flujos disponibles

### Incorporación y admisión

- El formulario público envía solicitudes a `POST /api/apply`.
- Las solicitudes se almacenan en Blob privado y cifradas.
- `/admin.html` conserva el panel de revisión de solicitudes y utiliza `THE_CIRCLE_ADMIN_KEY`.
- La clave de datos `THE_CIRCLE_DATA_KEY` debe permanecer estable: cambiarla impide descifrar registros históricos.

### Comunidad privada

- `/miembros` exige una invitación de un solo uso, con vencimiento de 14 días.
- Al activar la invitación, la persona elige un alias y confirma ser mayor de 18 años y aceptar las reglas.
- La sesión dura 30 días y se mantiene en una cookie HttpOnly.
- Cada miembro puede editar su alias, presentación, ciudad e intereses.
- La imagen de perfil es opcional, acepta JPG, PNG o WebP y tiene un máximo de 1,5 MB. Las imágenes se guardan en Blob privado.
- El muro privado admite publicaciones, comentarios y categorías temáticas.
- Los miembros pueden denunciar publicaciones o comentarios. Administración puede revisar el contenido denunciado y ocultarlo.
- No hay directorio público, exposición de correos/teléfonos ni mensajería privada entre miembros en esta versión.

### Administración de comunidad

- `/community-admin.html` permite crear invitaciones y revisar denuncias.
- Requiere la clave `THE_CIRCLE_ADMIN_KEY`, enviada en el encabezado `x-admin-key`.
- No publiques ni compartas la clave administrativa.

## Variables de entorno de Vercel

- `BLOB_READ_WRITE_TOKEN`: token generado por el almacén privado de Blob.
- `THE_CIRCLE_DATA_KEY`: clave hexadecimal de 32 bytes para AES-256-GCM.
- `THE_CIRCLE_SESSION_SECRET`: secreto hexadecimal de 32 bytes para firmar sesiones.
- `THE_CIRCLE_ADMIN_KEY`: clave administrativa aleatoria.

Las tres claves `THE_CIRCLE_*` deben ser secretos de Vercel, nunca variables públicas `VITE_*`. No reutilizar ni regenerar `THE_CIRCLE_DATA_KEY` una vez que existan registros.

## Desarrollo

```bash
npm install
npm run dev
npm run build
npm run lint
```

Las rutas API requieren Vercel Functions y el almacén Blob conectado; no funcionan como backend persistente en un servidor estático de GitHub Pages.
