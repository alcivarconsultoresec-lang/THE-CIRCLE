# THE CIRCLE

Aplicación social para adultos (+18). Un único producto, un único repositorio y una única rama de trabajo: `main`.

## Producto
THE CIRCLE permite registrarse e iniciar sesión con correo electrónico y contraseña, crear un perfil y participar en una comunidad con publicaciones, comentarios y herramientas de convivencia. No utiliza invitaciones individuales ni claves compartidas para el registro.

## Stack
- React, TypeScript y Vite.
- Vercel Functions para la API.
- Vercel Blob para persistencia.
- Sesiones seguras mediante cookie HttpOnly.
- Autenticación propia con contraseña derivada mediante scrypt y sesiones firmadas.

## Desarrollo
```bash
npm install
npm run dev
npm run build
```

## Autenticación\n\nEl registro y el inicio de sesión son propios de la aplicación. No requieren Client ID, OAuth externo ni claves compartidas de acceso. Las contraseñas se almacenan como derivaciones scrypt con sal individual; los datos privados se cifran en Vercel Blob.\n