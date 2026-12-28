# THE CIRCLE

Aplicación social para adultos (+18). Este repositorio es la fuente de código del producto.

## Identidad del producto

THE CIRCLE es una comunidad social adulta centrada en placer, exploración, nudismo, intercambio y conexiones. La plataforma integra perfiles, publicaciones, comentarios, mensajería, descubrimiento de miembros y espacios editoriales. La convivencia se sostiene mediante acuerdos claros, consentimiento y privacidad.

## Stack

- React, TypeScript y Vite.
- Vercel Functions para la API.
- Vercel Blob y Neon según el módulo de persistencia.
- Sesiones seguras mediante cookie HttpOnly.
- Autenticación propia con contraseñas derivadas mediante scrypt.

## URL pública oficial

**https://the-circle-community.vercel.app/**

Esta es la URL estable que se debe compartir y utilizar para las comprobaciones públicas. No compartir URLs aleatorias de despliegues individuales (`*.vercel.app` con sufijos) ni enlaces de previews.

## Estado operativo verificado — 28 de diciembre de 2026

- Repositorio: `alcivarconsultoresec-lang/THE-CIRCLE`.
- Rama predeterminada de GitHub: `main`.
- Rama de trabajo que contiene el estado más reciente verificado: `feat/image-generation-comfyui`.
- Último despliegue de producción observado: `READY`, commit `50b01132de4b52457a02ea97d58efbb336a57d35`.
- URL técnica de ese despliegue: `https://the-circle-community-mgn1wd9zr.vercel.app/` (referencia interna; no compartir).
- La URL pública oficial y la URL técnica anterior respondieron HTTP 200 y entregaron el mismo HTML en la comprobación realizada.
- Vercel informa tres alias en los metadatos del despliegue, pero la consulta de dominios del proyecto devolvió un dominio verificado: `the-circle-community.vercel.app`.
- La propiedad `live` del proyecto fue devuelta como `false` por la API de Vercel pese a que el despliegue de producción y el dominio respondieron HTTP 200. No interpretar esa propiedad aislada como prueba de caída del sitio.

## Gobierno de ramas

Ramas existentes al momento de la comprobación:

- `main` — rama predeterminada; no modificar ni fusionar sin autorización expresa.
- `feat/image-generation-comfyui` — rama de trabajo activa y origen del despliegue más reciente.
- `deploy/render-preview-2026-12-27`
- `editorial-adulto-2026-12-27`
- `fix/storage-guardrails`
- `ux/community-first`
- `ux/newsroom-fullbleed-2026-12-27`
- `ux/package-01-entry`

Las ramas distintas de `main` y la rama activa quedan clasificadas como **pendientes de revisión**, no como obsoletas. No borrar, archivar, fusionar ni cambiar la rama de producción sin comparar su contenido y confirmar que no contiene trabajo único.

## Reglas para evitar nuevas versiones confusas

1. La URL pública oficial es siempre `https://the-circle-community.vercel.app/`.
2. Los enlaces únicos de despliegue se consideran referencias técnicas temporales, nunca URLs oficiales.
3. `main` es la rama predeterminada de GitHub; la rama activa de trabajo se declara explícitamente en este documento.
4. No crear ramas nuevas para cambios pequeños. Trabajar sobre la rama activa salvo que exista una razón técnica documentada.
5. No fusionar a `main`, borrar ramas, eliminar despliegues ni modificar datos de producción sin autorización expresa.
6. Antes de publicar, registrar commit, rama, estado del despliegue y URL estable; después comprobar HTTP y la experiencia funcional.
7. Un despliegue `READY` solo confirma que Vercel terminó el despliegue. No demuestra que los flujos de registro, sesión, publicaciones, medios o mensajería funcionen.
8. Las previews se usan solo para revisión técnica interna y no se distribuyen a miembros.

## Bitácora de auditoría

### 2026-12-28 — Consolidación inicial de control

- Se identificaron 8 ramas en el repositorio: `main` y 7 ramas de trabajo.
- La documentación anterior afirmaba que existía una única rama `main`; esa afirmación era incorrecta y se reemplaza por el inventario real.
- Se verificó el último despliegue de producción: estado `READY`, rama `feat/image-generation-comfyui`, commit `50b01132de4b52457a02ea97d58efbb336a57d35`.
- Se comprobó por HTTP la URL estable oficial y la URL técnica del despliegue; ambas respondieron 200 y entregaron el mismo HTML.
- Se confirmó `the-circle-community.vercel.app` como dominio verificado devuelto por la consulta de dominios del proyecto.
- No se eliminaron despliegues, ramas, dominios ni datos. El historial se conserva mientras se determina qué referencias pueden retirarse sin afectar producción.
- Hallazgo pendiente: la rama que sirve producción no coincide con la rama predeterminada `main`. Mantenerlo visible; no corregirlo mediante una fusión automática.
