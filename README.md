# THE CIRCLE

Aplicación social para adultos (+18). Un único producto, un único repositorio y una única rama de trabajo: `main`.

## Producto
THE CIRCLE permite registrarse e iniciar sesión con Google, crear un perfil y participar en una comunidad con publicaciones, comentarios y herramientas de convivencia. No utiliza invitaciones individuales ni claves compartidas para el registro.

## Stack
- React, TypeScript y Vite.
- Vercel Functions para la API.
- Vercel Blob para persistencia.
- Sesiones seguras mediante cookie HttpOnly.
- Google Identity Services para autenticación OAuth.

## Desarrollo
```bash
npm install
npm run dev
npm run build
```

## Configuración de autenticación Google
Configurar en Vercel:
- `VITE_GOOGLE_CLIENT_ID`: Client ID OAuth para el cliente web.
- `GOOGLE_CLIENT_ID`: el mismo Client ID, validado por la API.

En Google Cloud Console, autorizar el dominio de producción y los orígenes de JavaScript correspondientes. No guardar secretos OAuth en el repositorio.

## Infraestructura
El despliegue oficial es Vercel, desde la rama `main`. No se mantiene un segundo despliegue en GitHub Pages.

Las variables privadas existentes de Blob, cifrado y sesiones deben conservarse sin regenerarlas para no perder acceso a los datos existentes.
