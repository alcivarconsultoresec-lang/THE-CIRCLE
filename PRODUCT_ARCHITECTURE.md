# THE CIRCLE — Producto y arquitectura vigente

## Identidad
THE CIRCLE es una red social abierta para adultos (+18), centrada en sexo, placer, hedonismo, fantasías, experiencias y conexión humana. La participación se rige por consentimiento, privacidad, respeto y moderación.

## Experiencia
- Entrada directa a la aplicación.
- Registro e inicio de sesión con correo electrónico y contraseña.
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
- La API valida credenciales con scrypt y firma sesiones seguras.
- La persona confirma ser mayor de 18 años antes de iniciar el registro.

## Arquitectura técnica
- Un solo repositorio: `alcivarconsultoresec-lang/THE-CIRCLE`.
- Una sola rama de trabajo: `main`.
- Un solo despliegue oficial: Vercel.
- Frontend: React, TypeScript y Vite.
- Backend: Vercel Functions.
- Persistencia: Vercel Blob.
- Sesiones: cookie HttpOnly y firma HMAC.
- Autenticación: Autenticación propia con scrypt, sesiones firmadas y almacenamiento privado cifrado.

## Datos y seguridad
Preservar los registros existentes. No eliminar perfiles, publicaciones ni archivos de datos durante la limpieza del código. Mantener secretos de infraestructura exclusivamente en variables de entorno de Vercel. Los datos íntimos y los intereses son voluntarios y deben tener controles de privacidad.

## Estado de integración
El registro no depende de proveedores OAuth externos. El flujo requiere validar en producción el alta, el inicio de sesión, la sesión y las operaciones sociales.
