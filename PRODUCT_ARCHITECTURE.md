# THE CIRCLE — Arquitectura de producto y plataforma

Estado: dirección arquitectónica inicial  
Fecha: 2026-12-23  
Repositorio: `alcivarconsultoresec-lang/THE-CIRCLE`

## 1. Tesis de producto

THE CIRCLE es una comunidad social privada para adultos cuyo centro es el sexo, el placer, el hedonismo, la curiosidad y la exploración compartida. No es un foro temático, un portal editorial, una agenda de eventos ni una plataforma de citas convencional.

La experiencia debe permitir que una persona entre para descubrir, observar, expresarse, participar, encontrar afinidades y construir relaciones dentro de una comunidad con privacidad y reglas claras.

La unidad central del producto no es la publicación: es la participación y la relación entre miembros.

## 2. Arquitectura de experiencia

La aplicación autenticada se organiza en cuatro espacios principales y un área personal persistente.

### A. Descubrir
Propósito: dar valor inmediato al entrar, incluso sin intención de publicar.

Contenido:
- Actividad reciente y conversaciones que están generando participación.
- Temas y etiquetas con movimiento.
- Selecciones editoriales y preguntas detonadoras.
- Miembros y afinidades sugeridas con criterios transparentes.
- Accesos a conversaciones activas.

Regla: no fingir actividad. Si la comunidad aún es pequeña, mostrar temas destacados, propuestas editoriales y conversaciones reales sin inventar métricas ni actividad.

### B. Comunidad
Propósito: espacio social común.

Contenido:
- Feed de publicaciones.
- Respuestas y conversaciones.
- Reacciones.
- Filtros por tema.
- Publicación de texto y, en fases posteriores, medios.
- Herramientas de denuncia, bloqueo y moderación.

El feed debe admitir paginación y ordenar con criterios explícitos. La cronología debe seguir disponible; cualquier ranking debe ser explicable y no manipular la visibilidad de contenido íntimo.

### C. Explorar
Propósito: convertir los intereses en rutas de descubrimiento.

Contenido:
- Taxonomía navegable de intereses y temas.
- Páginas temáticas con conversaciones, preguntas y recursos.
- Preferencias elegidas voluntariamente por cada miembro.
- Seguimiento de temas.
- Encuestas o dinámicas comunitarias no invasivas.

No inferir orientación, prácticas ni preferencias íntimas a partir de conducta silenciosa. Los intereses sensibles deben ser voluntarios, editables y con visibilidad controlada.

### D. Conectar
Propósito: facilitar que los miembros encuentren afinidades sin exponerlos.

Contenido:
- Directorio de perfiles con campos controlados por el titular.
- Filtros por intereses voluntariamente declarados.
- Seguir/dejar de seguir como primera relación social.
- Controles de visibilidad, bloqueo y denuncia.
- Mensajería privada solo en una fase posterior, cuando existan controles de solicitud, bloqueo, denuncia, límites antiacoso y moderación adecuados.

### E. Área personal persistente
- Perfil y preferencias.
- Temas seguidos.
- Actividad propia.
- Guardados.
- Notificaciones.
- Privacidad y seguridad.
- Cerrar sesión.

## 3. Navegación

En escritorio: navegación lateral o superior persistente con Descubrir, Comunidad, Explorar y Conectar; acceso al perfil y notificaciones separado.

En móvil: navegación inferior persistente para los cuatro espacios principales; perfil y configuración accesibles desde el avatar.

No usar scroll automático para simular navegación. Cada espacio debe tener ruta propia y conservar su estado al navegar.

Rutas propuestas:
- `/miembros/descubrir`
- `/miembros/comunidad`
- `/miembros/explorar`
- `/miembros/conectar`
- `/miembros/perfil`
- `/miembros/ajustes`

La ruta heredada `/miembros` debe redirigir o resolver a Descubrir sin romper enlaces existentes ni el acceso por invitación.

## 4. Modelo de dominio

Entidades existentes que deben preservarse:
- Member
- Invite
- Post
- Comment
- Report
- Block relationship
- Avatar

Nuevas entidades propuestas:
- Reaction: miembro, publicación/comentario, tipo, fecha; una reacción activa por miembro y objetivo.
- Follow: seguidor, seguido, fecha; relación unidireccional.
- Topic: identificador estable, nombre, descripción, estado y jerarquía.
- MemberTopic: miembro, tema, nivel de visibilidad y fecha de elección.
- SavedItem: miembro, tipo de recurso, identificador y fecha.
- ActivityEvent: actor, tipo, objeto, fecha y visibilidad; solo para eventos que deban aparecer en actividad.
- Notification: destinatario, tipo, referencia, lectura y fecha.

No introducir DMs en la primera fase. No añadir puntuaciones públicas de atractivo, popularidad sexual, reputación íntima ni rankings de personas.

## 5. Arquitectura técnica objetivo

Mantener por ahora:
- React 19 + TypeScript + Vite.
- React Router.
- Vercel Functions.
- Vercel Blob privado.
- AES-256-GCM para registros cifrados.
- Cookie HttpOnly y sesiones HMAC existentes.

Separación progresiva:
- UI: layouts, navegación, páginas y componentes de interacción.
- Application: casos de uso (crear publicación, reaccionar, seguir tema, seguir miembro).
- Domain: entidades, reglas de visibilidad y validaciones.
- Infrastructure: Blob, cifrado, sesiones y persistencia.

No hacer una migración de base de datos ni reescribir el backend como primer paso. Añadir capacidades de forma incremental y compatible con los datos actuales.

## 6. Privacidad, seguridad y moderación como invariantes

- Todo contenido comunitario permanece privado y requiere sesión válida.
- Los datos íntimos y los intereses son voluntarios y con visibilidad configurable.
- No exponer correo, teléfono ni datos administrativos en perfiles.
- Respetar bloqueos en feed, directorio, reacciones, sugerencias y futuras notificaciones.
- Las denuncias deben permitir revisión y trazabilidad administrativa.
- Validar límites de tamaño, frecuencia y formato en servidor.
- No convertir vistas, clics o silencios en inferencias de preferencias sexuales.
- No vender datos personales ni confesiones íntimas. Cualquier análisis comercial futuro debe ser agregado, minimizado y sujeto a información y autorización apropiadas.

## 7. Secuencia de construcción

### Fase 0 — Base y navegación
- Crear shell autenticado con navegación persistente.
- Separar las rutas principales.
- Mantener intactos los flujos de invitación, perfil y sesión.
- Reubicar el feed actual dentro de Comunidad.
- Añadir estados vacíos útiles y diseño responsive.

### Fase 1 — Interacción social
- Reacciones a publicaciones.
- Seguir miembros.
- Temas seguidos.
- Paginación de feed y directorio.
- Actividad derivada de acciones reales.

### Fase 2 — Descubrimiento
- Inicio Descubrir con conversaciones activas y temas destacados.
- Páginas temáticas.
- Filtros por intereses declarados.
- Guardados y notificaciones básicas.

### Fase 3 — Conexión y expansión
- Mejoras de perfiles y controles de visibilidad.
- Solicitudes de conversación y mensajería solo tras implementar protecciones.
- Medios compartidos con revisión, límites y controles adecuados.

## 8. Criterios de aceptación del rediseño

- Un miembro puede entrar y encontrar algo relevante sin tener que publicar.
- Cada espacio principal tiene propósito, ruta y navegación propios.
- Las interacciones cambian el estado real del sistema; no son controles decorativos.
- Bloqueos y privacidad se aplican de forma consistente en todos los espacios.
- La comunidad sigue funcionando con pocos miembros y no simula popularidad.
- El diseño es utilizable en móvil y escritorio.
- Los flujos existentes de invitación, sesión, perfil, publicación y comentario siguen operativos.
- Cada fase se despliega y verifica antes de avanzar a la siguiente.

## 9. Decisión inmediata

Construir primero el shell de navegación autenticada y separar Descubrir, Comunidad, Explorar y Conectar en rutas reales. No añadir todavía mensajería, algoritmos de recomendación ni más categorías al formulario actual.

La primera entrega debe cambiar la estructura de la experiencia sin romper el backend existente.
