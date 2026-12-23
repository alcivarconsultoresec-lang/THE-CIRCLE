# THE CIRCLE — Producto y arquitectura vigente

## Identidad
THE CIRCLE es una red social abierta para adultos (+18), centrada en sexo, placer, hedonismo, fantasías, experiencias y conexión humana. La participación se rige por consentimiento, privacidad, respeto y moderación.

## Experiencia
- Entrada directa a la aplicación.
- Registro e inicio de sesión con Google.
- Creación automática del perfil inicial.
- Perfil editable.
- Feed comunitario, publicaciones y comentarios.
- Descubrimiento de temas y conexiones.
- Denuncias y herramientas de moderación.
- Primera etapa dimensionada para hasta 500 miembros.

## Reglas de acceso
- No hay invitaciones individuales.
- No hay claves compartidas de acceso.
- No hay aprobación manual para el registro.
- Google OAuth verifica la identidad de la cuenta.
- La persona confirma ser mayor de 18 años antes de iniciar el registro.

## Arquitectura técnica
- Un solo repositorio: `alcivarconsultoresec-lang/THE-CIRCLE`.
- Una sola rama de trabajo: `main`.
- Un solo despliegue oficial: Vercel.
- Frontend: React, TypeScript y Vite.
- Backend: Vercel Functions.
- Persistencia: Vercel Blob.
- Sesiones: cookie HttpOnly y firma HMAC.
- Autenticación: Google Identity Services y validación de ID token en servidor.

## Datos y seguridad
Preservar los registros existentes. No eliminar perfiles, publicaciones ni archivos de datos durante la limpieza del código. Mantener secretos de infraestructura exclusivamente en variables de entorno de Vercel. Los datos íntimos y los intereses son voluntarios y deben tener controles de privacidad.

## Estado de integración
El código de autenticación Google está incorporado. La integración solo se considera operativa cuando existan los Client IDs OAuth en Vercel y se haya probado el flujo real de registro, sesión y acceso a la comunidad.
