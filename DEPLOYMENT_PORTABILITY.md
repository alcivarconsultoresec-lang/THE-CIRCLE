# THE CIRCLE — Portabilidad de despliegue

Fecha: 2026-12-27

## Objetivo

Evitar que el desarrollo y las pruebas de THE CIRCLE dependan de la cuota diaria de despliegues de Vercel. GitHub permanece como repositorio fuente. Vercel no se elimina ni se modifica la producción actual.

## Adaptación incluida en esta rama

- `server.js`: servidor Node.js independiente de Vercel.
- Sirve el frontend compilado desde `dist/`.
- Conserva las rutas SPA y añade `/healthz` para comprobación de disponibilidad.
- Adapta `/api/community` al manejador de la comunidad ya existente, sin reescribir la lógica de registro, sesión, publicaciones, perfiles, moderación o medios.
- `package.json`: incorpora `npm start` y valida la sintaxis del servidor durante la compilación.
- `render.yaml`: configuración reproducible de un servicio web de prueba en Render, plan gratuito y despliegue automático desde esta rama.\n- `netlify/functions/community.mjs`: adaptador de la misma API para Netlify Functions, incluida la respuesta binaria de imágenes y avatares.\n- `netlify.toml`: publicación de `dist/`, redirección de `/api/community` a la función y fallback SPA.

## Variables de entorno

Necesarias para que las operaciones de comunidad funcionen:

- `DATABASE_URL`: conexión a Neon PostgreSQL.
- `THE_CIRCLE_DATA_KEY`: clave AES-256-GCM que cifra los registros.
- `THE_CIRCLE_SESSION_SECRET`: firma de sesiones.

Opcionales según funciones habilitadas:

- `THE_CIRCLE_ADMIN_KEY`
- `THE_CIRCLE_OWNER_LINK_KEY`
- `THE_CIRCLE_PUBLIC_URL`
- `RESEND_API_KEY`
- `THE_CIRCLE_EMAIL_FROM`
- `BLOB_READ_WRITE_TOKEN` (compatibilidad de lectura heredada).

Las claves no se almacenan en el repositorio. Deben configurarse como secretos del proveedor de alojamiento. No se deben copiar datos de producción a un entorno de prueba sin decidirlo expresamente.

## Verificación técnica

- GitHub Actions: compilación y validación completadas correctamente.
- Run: https://github.com/alcivarconsultoresec-lang/THE-CIRCLE/actions/runs/52140240675
- Rama: `deploy/render-preview-2026-12-27`
- Commit de la ejecución correcta: `34eb1cc4e8b81fdae33db70f76fc04d24fa18d78`.

## Estado de alojamiento

Se intentó crear el servicio alternativo en el workspace conectado de Render. Render rechazó la operación con HTTP 402, código `billing_suspended`. No se creó ningún servicio ni se generó una URL de prueba.

La configuración y el servidor ya están preparados en el repositorio. Para publicar desde Render es necesario que el workspace vuelva a estar habilitado. La cuenta no debe cambiarse ni asociarse a un plan de pago sin autorización.

## Alcance pendiente de validación

Una vez disponible un alojamiento:
1. Confirmar respuesta HTTP de `/healthz`.
2. Verificar que el frontend y las rutas SPA cargan.
3. Configurar secretos en el panel del proveedor.
4. Probar registro, login, sesión, feed, publicación, comentarios, perfil, avatar e imágenes.
5. No declarar el entorno apto para usuarios externos hasta superar esas pruebas.

## Restricciones de seguridad y continuidad

- No cambiar ni borrar el proyecto Vercel existente.
- No apuntar un preview a la base de producción sin autorización explícita.
- No incluir secretos en GitHub, logs ni documentación.
- Mantener el mismo contrato de API del frontend para que cambiar de alojamiento no requiera rehacer la interfaz.
