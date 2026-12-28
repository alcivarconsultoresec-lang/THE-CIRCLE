# THE CIRCLE — Arquitectura, estado y protocolo de auditoría

**Documento rector del proyecto.** Actualizar este archivo cada vez que cambie una decisión arquitectónica, una rama de trabajo, el estado de un paquete o una configuración de infraestructura.

- Última consolidación: 2026-12-25
- Repositorio: https://github.com/alcivarconsultoresec-lang/THE-CIRCLE
- Proyecto Vercel: `the-circle-community`
- Estado del documento: vigente para orientar trabajo y auditorías; no sustituye pruebas de ejecución.

## 1. Producto y propósito

THE CIRCLE es una comunidad/plataforma social para personas adultas (+18), inicialmente en Santiago, con una primera capacidad objetivo de hasta 500 miembros. Su razón de ser es la conexión humana, sexualidad, placer, hedonismo, curiosidad y experiencias compartidas sin vergüenza, dentro de un marco explícito de consentimiento, respeto, privacidad, educación y moderación.

No es un club VIP, una productora de eventos ni un grupo de WhatsApp. La comunidad se construye primero; la monetización se desarrollará después mediante alianzas, contenido/información y participación.

Principios de producto:
- Entrada sencilla y comprensión inmediata del propósito.
- Registro abierto, sin invitaciones ni aprobación manual.
- Experiencia social real: perfil, feed, publicaciones y descubrimiento.
- Seguridad y control de privacidad; especial atención a que la experiencia sea acogedora para mujeres.
- Diseño urbano, cosmopolita, diverso y cálido; evitar estética genérica de club nocturno.
- Mobile-first y responsive en móvil, tablet y escritorio.
- Captación inicial orgánica; no asumir inversión publicitaria ni dependencia de Instagram.

## 2. Mapa funcional del producto

La experiencia se organiza en seis paquetes de frontend:

1. **Identidad y primera impresión:** portada, propuesta de valor, bienvenida, acceso y registro.
2. **Experiencia comunitaria:** feed, publicaciones, historias, categorías, comentarios y reacciones.
3. **Identidad personal:** perfil, foto, biografía, intereses, preferencias y privacidad visible.
4. **Interacción social:** directorio, descubrimiento, conexiones y mensajería.
5. **Universo editorial:** blog independiente del foro, educación, anuncios, actividades y colaboraciones.
6. **Sistema visual:** tipografía, color, iconografía, imágenes, animación y responsive.

Criterios de aceptación:
- La propuesta se entiende en pocos segundos.
- El lenguaje expresa libertad, placer, diversidad y respeto sin moralizar ni convertir el proyecto en un club.
- Las interacciones visibles funcionan; no hay botones decorativos ni pantallas vacías sin explicación.
- No se presentan textos de prueba como contenido real.
- La composición y los controles funcionan en móvil, tablet y escritorio.
- La identidad visual es coherente y usa los recursos gráficos del repositorio.

## 3. Arquitectura técnica conocida

- Repositorio único: `alcivarconsultoresec-lang/THE-CIRCLE`.
- Frontend: React + TypeScript + Vite.
- Backend: funciones serverless de Vercel en `api/`.
- Hosting y despliegue: proyecto Vercel `the-circle-community`.
- Enrutamiento SPA: rewrite a `/index.html` en `vercel.json`.
- Persistencia y autenticación descritas por la arquitectura previa: Vercel Blob, credenciales con scrypt, sesiones firmadas y cookie HttpOnly.
- Los detalles de cifrado, retención, límites de archivos, moderación y recuperación deben verificarse en código y configuración antes de declararlos como garantías de producción.

**Regla de seguridad:** no borrar, migrar, reinicializar ni sobrescribir registros o archivos persistentes durante auditorías de frontend. No exponer secretos. No hacer pruebas destructivas con datos reales.

## 4. Repositorio y control de cambios

La política vigente es deliberadamente simple:

| Elemento | Función | Regla |
|---|---|---|
| `main` | Rama oficial vinculada a producción | No usar para experimentación. Solo recibe cambios aprobados. |
| `ux/package-01-entry` | Rama única de trabajo frontend | Reutilizarla para todos los paquetes y correcciones de UX. |
| `fix/storage-guardrails` | Trabajo aislado de backend/storage | Conservar separada mientras backend esté pausado. |
| `ux/community-first` | Rama anterior de UX | Su trabajo está contenido en `ux/package-01-entry`; no continuar desarrollando aquí. No borrar sin decisión explícita. |

No crear ramas por paquete, auditoría o corrección. No fusionar a `main` sin aprobación expresa de la experiencia por parte del responsable del producto.

Las auditorías son de solo lectura. No deben crear ramas, editar archivos, abrir despliegues ni modificar datos. Si una auditoría descubre un problema, documentar evidencia y corregirlo en la rama activa únicamente cuando se autorice la ejecución.

## 5. Vercel: producción y previews

Proyecto: `the-circle-community`  
ID conocido: `prj_BoNd9NWNifFZ9nkI73bQJ2JqgXVj`  
Dominio principal: `https://the-circle-community.vercel.app/`

Referencia de producción comprobada al consolidar este documento:
- Deployment: `dpl_H6odZjH3ParQ1xhQknFsDhB2HibY`
- Commit: `0450ace74c58d1a15f27ce8f684ff607275ae474` (`main`)
- Estado observado: READY.
- URL de deployment: `https://the-circle-community-chjg1fpxv.vercel.app`

Preview de trabajo observado:
- Deployment: `dpl_4as3Ch4z6QT1cpP5dW4UzcmtWDXr`
- Commit: `bcd0b1b0b638da3aea7255b1e197ac4f99680834`
- Rama: `ux/package-01-entry`
- Estado observado: READY.
- URL: `https://the-circle-community-2htmc5ydi.vercel.app`

Estos estados son una fotografía del momento de revisión, no una garantía de disponibilidad futura. Un estado READY confirma que Vercel terminó el despliegue; no demuestra por sí solo que el flujo funcional haya sido probado.

### Control de despliegues configurado

El plan Hobby no permite Deployment Policies avanzadas; Vercel rechazó esa configuración con `pro_plan_required`. Se configuró en el proyecto el **Ignored Build Step** con esta política:

- `main`: continuar siempre con el build de producción.
- `ux/package-01-entry`: continuar solo si el mensaje del commit contiene `[preview]`.
- Cualquier otra rama Git: ignorar/cancelar el build.

Por tanto, los commits ordinarios de auditoría/documentación/corrección en la rama activa no deben producir previews READY. Para solicitar un Preview deliberado, el commit de cierre del paquete debe incluir literalmente `[preview]` en su mensaje.

**Limitación importante:** Vercel crea el registro del intento antes de ejecutar el Ignored Build Step. Los intentos ignorados pueden seguir apareciendo como CANCELED en el historial. Esta regla reduce builds y previews READY, pero no garantiza que el contador histórico de registros deje de crecer. No borrar despliegues históricos indiscriminadamente.

**No cambiar esta política** sin actualizar este documento y verificar el efecto. La política avanzada para filtrar fuentes Git/CLI requiere un plan superior; no se ha activado.

## 6. Protocolo de trabajo por paquete

1. Trabajar en `ux/package-01-entry`; no crear otra rama.
2. Leer este documento, el estado de la rama y los archivos implicados antes de editar.
3. Agrupar cambios por paquete de entregables, no por microtareas.
4. Hacer auditoría de solo lectura antes y después de los cambios.
5. Ejecutar comprobaciones técnicas disponibles (build, lint, pruebas automatizadas) y registrar exactamente cuáles se ejecutaron y sus resultados.
6. No llamar READY a una funcionalidad solo porque el build terminó. Probar el flujo real cuando exista acceso a navegador/entorno adecuado.
7. Generar un Preview solo al cerrar un paquete y solo con un commit cuyo mensaje contenga `[preview]`.
8. El responsable del producto revisa la URL del Preview y aprueba o solicita correcciones.
9. Solo después de aprobación expresa se integra el paquete a `main`, generando un único despliegue de producción por liberación aprobada.
10. Registrar en la sección 8 qué cambió, commit, Preview/producción y pruebas ejecutadas.

## 7. Prioridad y límites actuales

- Prioridad: completar y aprobar el frontend antes de retomar optimizaciones o cambios de backend.
- Backend/storage permanece pausado salvo que una limitación bloquee la presentación o el uso de una funcionalidad frontend.
- No recuperar, migrar ni reactivar datos de pruebas históricas o sistemas antiguos de admisión.
- No duplicar paneles administrativos, sistemas de invitación ni proyectos Vercel.
- No afirmar que se recorrió visualmente el sitio, se completó un registro real o se verificó una interacción si no se ejecutó esa prueba.

## 8. Registro de estado y decisiones

### 2026-12-25 — Paquete 1: entrada y primera impresión
- Rama: `ux/package-01-entry`.
- Commit de referencia: `bcd0b1b0b638da3aea7255b1e197ac4f99680834`.
- Incluye revisión de portada, propuesta de valor, principios, acceso/registro y tratamiento responsive.
- Preview Vercel: `https://the-circle-community-2htmc5ydi.vercel.app` (READY observado).
- No está aprobado para integrar en `main`.
- No se ha certificado todavía un registro real ni un recorrido interactivo completo en navegador.

### 2026-12-25 — Consolidación de ramas y despliegues
- Se estableció `main` como producción y `ux/package-01-entry` como rama única activa.
- `ux/community-first` deja de ser rama activa; `fix/storage-guardrails` permanece aislada.
- Se observó un historial de al menos 100 despliegues de producción en la primera página consultada y 11 previews recientes; hay estados READY, ERROR y CANCELED.
- Se configuró Ignored Build Step para que solo `main` y commits marcados `[preview]` en la rama activa continúen al build.
- Deployment Policies avanzadas no disponibles en el plan Hobby.
- No se eliminaron despliegues históricos ni ramas.

### Plantilla para futuros avances
Para cada actualización, añadir una entrada con:
- Fecha:
- Paquete/área:
- Rama y commit:
- Archivos/componentes afectados:
- Preview URL e ID (si se generó):
- Pruebas realmente ejecutadas y resultado:
- Estado: en trabajo / listo para revisión / aprobado / integrado en producción.
- Decisiones o riesgos abiertos:

## 9. Fuente de verdad

Orden de precedencia cuando haya contradicciones:
1. Código y configuración realmente presentes en el commit indicado.
2. Estado actual de GitHub y Vercel consultado en el momento de la auditoría.
3. Este documento, actualizado con evidencia.
4. Informes o mensajes históricos.

No asumir que una afirmación antigua sigue vigente. Toda auditoría debe indicar el commit exacto que examinó y separar hechos verificados, inferencias y pruebas no realizadas.


---

## 10. Cambio de método: reconstrucción de ingeniería

**Decisión vigente desde el 25 de diciembre de 2026:** se detienen las auditorías repetitivas y las pruebas de aceptación sobre componentes que ya se sabe que no funcionan. Los bloqueos se tratan como problemas de ingeniería: se identifican los componentes y contratos afectados, se reemplazan o reconstruyen y se integran en paquetes funcionales.

### Reglas de ejecución

1. No crear nuevas ramas por paquete ni por auditoría. El trabajo continúa en `ux/package-01-entry`.
2. No fusionar a `main`, cambiar producción ni modificar datos persistentes sin autorización expresa.
3. No realizar nuevas auditorías generales ni seguir ampliando matrices para componentes conocidos como defectuosos.
4. Cada paquete debe entregar componentes implementados, integrados y con responsabilidades claras.
5. La verificación al cierre de cada paquete se limita a comprobar que la implementación nueva cumple su contrato; no se convierte en otra ronda de diagnóstico.
6. No utilizar datos simulados para aparentar funcionalidades conectadas. Los estados vacíos deben ser explícitos.
7. Mantener la prioridad frontend-first. Los contratos backend existentes se reutilizan mientras permitan la experiencia; cualquier reconstrucción backend debe responder a una necesidad concreta del producto.
8. Preservar las cuentas y publicaciones de prueba existentes. No migrar, borrar ni reinicializar almacenamiento durante esta reconstrucción.

### Arquitectura frontend de destino

La experiencia se reorganiza por dominios funcionales, evitando que una única página concentre estado, transporte HTTP, formularios, navegación y renderizado:

- `src/app/`: composición raíz, sesión, ciclo de vida y cliente HTTP.
- `src/features/auth/` (migración desde `src/app/AccessScreen.tsx`): registro, inicio y estados de acceso.
- `src/features/community/` (migración desde `src/app/CommunityShell.tsx`): navegación autenticada y feed.
- `src/features/profile/`: perfil, avatar y privacidad.
- `src/features/discovery/`: directorio, filtros y perfiles públicos.
- `src/features/messaging/`: bandeja, conversaciones y controles de contacto.
- `src/features/stories/`: historias y medios.
- `src/features/editorial/`: blog, aprendizaje y contenidos independientes del foro.
- `src/shared/ui/`: componentes visuales reutilizables.
- `src/shared/styles/`: tokens y estilos globales por sistema.

La separación por carpetas se completará progresivamente al reconstruir cada paquete; no se moverá código en masa sin migrar sus dependencias.

### Paquete de ingeniería 01 — Acceso y contenedor comunitario

**Implementado en la rama `ux/package-01-entry`:**

- Cliente HTTP común con credenciales same-origin, no-cache, errores normalizados y serialización JSON.
- Pantalla de registro e inicio de sesión diferenciadas; la confirmación +18 se exige en registro, no en login.
- Composición raíz con recuperación de sesión mediante `me`.
- Contenedor comunitario responsive con navegación lateral de escritorio y barra inferior móvil de cinco destinos en una sola fila.
- Feed conectado a la API para carga, publicación de texto, reacciones y comentarios.
- Estados de carga inicial, error, vacío y confirmación.
- Estilos nuevos encapsulados con prefijo `tc-`, sin depender de las clases heredadas de la página monolítica.

**Archivos nuevos:**

- `src/app/api.ts`
- `src/app/types.ts`
- `src/app/AccessScreen.tsx`
- `src/app/CommunityShell.tsx`
- `src/app/rebuild.css`

**Archivos integrados:**

- `src/App.tsx`
- `src/main.tsx`

**Límite deliberado del paquete:** Explorar, Aprender, Conectar y Mensajes están visibles en la navegación, pero todavía no están reconstruidos; no se presentan como funcionalidades terminadas. Perfil, avatar, directorio, mensajería, historias, blog y moderación pertenecen a paquetes posteriores.

**Estado de verificación:** cambios escritos en GitHub en la rama de trabajo. No se declara build ni despliegue nuevo, porque el flujo de Preview estaba siendo omitido por la política Ignored Build Step. La integración se considera entregada a nivel de código, no certificada en navegador.

### Orden de reconstrucción

1. Acceso y contenedor comunitario (paquete 01).
2. Perfil, avatar y privacidad (implementado en código; pendiente validación de build/navegador).
3. Publicaciones, medios, comentarios y reacciones como módulo completo (implementación de texto e imagen incorporada; pendiente validación de build/navegador).
4. Descubrimiento, directorio y perfiles públicos (implementación incorporada; pendiente validación de build/navegador).
5. Mensajería y controles de contacto (implementación incorporada; pendiente validación de build/navegador).
6. Historias y medios.
7. Editorial / aprendizaje independiente del foro.
8. Integración final de navegación, responsive, accesibilidad y PWA.

No iniciar una nueva auditoría general entre paquetes. Resolver los problemas al construir el dominio correspondiente.


### Paquete de ingeniería 02 — Perfil, avatar y privacidad

**Implementado en código en `ux/package-01-entry`:**

- Editor de perfil integrado desde el acceso «Mi perfil» en la cabecera autenticada.
- Campos de presentación: alias público, ciudad, biografía e intereses.
- Preferencias personales y límites con controles separados para decidir si se muestran en el perfil público.
- Avatar privado servido por la API autenticada; carga de JPG/PNG/WebP, conversión en navegador a WebP, reducción de dimensiones y control de tamaño antes de enviar.
- Reutilización de los contratos existentes `me`, `profile` (PATCH) y `avatar` (POST/GET); no se modificó el almacenamiento ni se migraron registros.
- Actualización del miembro en el contenedor después de guardar perfil o avatar.

**Archivos:**
- Nuevo: `src/features/profile/ProfilePage.tsx`.
- Modificados: `src/app/CommunityShell.tsx`, `src/app/types.ts`, `src/app/rebuild.css`.

**Límite de verificación:** contratos y nombres de campos contrastados con `api/community.js`. No se ejecutó build ni prueba en navegador y no se creó despliegue. Estado: implementación escrita; validación de compilación e interacción pendiente.


### Paquete de ingeniería 03 — Publicaciones y medios

**Implementado en código en `ux/package-01-entry`:**

- El compositor admite texto, imagen o ambos; una publicación con imagen no depende de que el texto esté rellenado.
- Selector JPG/PNG/WebP, límite preventivo de 20 MB para el original, reducción de dimensión máxima a 1600 px y compresión en navegador a un máximo de 1,5 MB.
- Vista previa antes de publicar y opción para retirar el adjunto.
- Envío al contrato existente `post` con `mime` y `data`; el almacenamiento sigue siendo privado.
- Las imágenes del feed se solicitan con `mediaId` y `postId`, que el endpoint privado necesita para autorizar la lectura.
- El endpoint valida categoría, contenido y MIME antes de guardar; si falla la escritura de la publicación, intenta retirar el archivo recién creado para evitar medios huérfanos.
- Se corrigió el import de `ChangeEvent` y se conserva el comportamiento existente de comentarios y reacciones.

**Archivos:**
- Nuevo: `src/features/community/prepareCommunityImage.ts`.
- Modificados: `src/app/CommunityShell.tsx`, `src/app/rebuild.css`, `api/community.js`.

**Límite de verificación:** el contrato `post` y la autorización de `media` se contrastaron en el código. No se ejecutó build, carga real de imagen, lectura desde navegador ni despliegue. Estado: implementación escrita; validación de compilación e interacción pendiente.


### Paquete de ingeniería 04 — Descubrimiento, directorio y perfiles públicos

**Implementado en código en `ux/package-01-entry`:**

- Directorio autenticado con búsqueda local por alias, ciudad, biografía e intereses.
- Tarjetas de miembros con avatar privado cuando existe, ciudad, biografía e intereses compartidos.
- Vista de perfil público con solo los campos que el backend devuelve como visibles; los deseos y límites ocultos no se reciben desde la API.
- Acceso a avatares ajenos mediante el endpoint autenticado `avatar&memberId=...`.
- Bloqueo desde el perfil y vista de cuentas bloqueadas con opción de desbloquear.
- Actualización del cliente HTTP para admitir parámetros de consulta sin concatenarlos al nombre de acción.
- Integración del directorio en el destino «Explorar» de la navegación autenticada.

**Contratos reutilizados:** `members`, `member-profile`, `avatar`, `block`, `blocked`, `unblock`.

**Archivos:**
- Nuevo: `src/features/discovery/DiscoveryPage.tsx`.
- Modificados: `src/app/api.ts`, `src/app/CommunityShell.tsx`, `src/app/rebuild.css`.

**Límite de verificación:** contratos contrastados con `api/community.js`. No se ejecutó build ni pruebas de dos cuentas en navegador. Estado: implementación escrita; validación de compilación y comportamiento real pendiente.


### Paquete de ingeniería 05 — Mensajería privada

**Implementado en código en `ux/package-01-entry`:**

- Bandeja de conversaciones y vista de hilo privado.
- Inicio de conversación desde el directorio de miembros disponibles.
- Envío de texto con límite de 1200 caracteres, estados de envío, errores y confirmación.
- Reutilización de `inbox`, `members` y `message`; no se incorporan datos de contacto ni canales externos.
- Corrección del contrato `inbox`: ahora también excluye conversaciones cuando la otra cuenta bloqueó al miembro actual, filtra cuentas no activas y resuelve contrapartes desde una sola lectura del índice de miembros. La operación `message` ya impedía enviar en cualquiera de los dos sentidos de bloqueo.
- Integración de Mensajes en la navegación autenticada.

**Archivos:**
- Nuevo: `src/features/messaging/MessagingPage.tsx`.
- Modificados: `src/app/CommunityShell.tsx`, `src/app/rebuild.css`, `api/community.js`.

**Commits de implementación:** `8bbdcb990e67739cf984aec9bb1ca22d8869bb36`, `9faa78b32e2d8f1fdaa79013e3fc1d28a70947d5`, `9cc547268a95935b4ad206416050661c9b15d9a7`, `86cb8ba3b7a58f61c95241d58eea3da67e3d8ed0`, `d5a18a7aef8caae63b48b460ff1577dad8eda564`, `4d407acb7e238a2a3b287311afd5ef66d691a5b7`, `195affbe493f701bf9d0e1d8dcbbcaea0bb707b2`.

**Límite de verificación:** contratos contrastados con el backend. No se ejecutó build ni prueba real con dos cuentas. Estado: implementación escrita; validación de compilación y recorrido real pendiente.


### Paquete de ingeniería 06 — Historias efímeras

**Implementado en código en `ux/package-01-entry`:**

- Carril de historias integrado encima del compositor del feed.
- Creación de historia con texto, imagen o ambos; reutiliza el procesador de imagen y el límite de 1,5 MB.
- Agrupación visual por autor, acceso a las historias propias y visor con navegación entre historias de la misma persona.
- Expiración de 24 horas aplicada por el contrato backend existente; el listado omite historias vencidas, ocultas o pertenecientes a cuentas inactivas/bloqueadas.
- Las imágenes se sirven mediante el endpoint privado autenticado `media`, con `storyId` como vínculo de autorización.
- Rollback del archivo de imagen si falla la escritura del registro de historia; la interfaz diferencia publicación exitosa de fallo de refresco.

**Archivos:**
- Nuevo: `src/features/stories/StoriesBar.tsx`.
- Modificados: `src/app/CommunityShell.tsx`, `src/app/rebuild.css`, `api/community.js`.

**Contratos:** `stories` (GET), `story` (POST), `media` (GET con `storyId`).

**Límite de verificación:** contrato contrastado con el backend de la rama. No se ejecutó build, prueba de carga/lectura ni recorrido en navegador; no se creó despliegue y no se modificó `main`.


### Paquete de ingeniería 07 — Espacio editorial

**Implementado en código en `ux/package-01-entry`:**

- Navegación «Editorial» conectada a una experiencia independiente del feed.
- Portada con lectura destacada, biblioteca de artículos, filtros por categoría y búsqueda textual.
- Vista de lectura de formato largo con metadatos, tiempo estimado, secciones, listas y lecturas relacionadas.
- Biblioteca inicial de cuatro artículos originales: consentimiento, límites personales, privacidad digital y curiosidad/exploración.
- Diseño responsive para escritorio y móvil.

**Archivos:**
- Nuevos: `src/features/editorial/EditorialPage.tsx`, `src/features/editorial/editorialContent.ts`.
- Modificados: `src/app/CommunityShell.tsx`, `src/app/rebuild.css`.

**Límite funcional deliberado:** la biblioteca se sirve desde contenido versionado en el repositorio. No se afirma que exista un CMS ni una API editorial. El panel de autoría, persistencia dinámica y publicación editorial desde la comunidad quedan fuera de este paquete.

**Límite de verificación:** no se ejecutó build ni recorrido en navegador; no se creó despliegue y no se modificó `main`.


### Paquete de ingeniería 08 — Conectar y conversaciones temáticas

**Implementado en código en `ux/package-01-entry`:**

- Se reemplazó el destino provisional «Conectar» por un índice de 11 temas que corresponden exactamente a las categorías aceptadas por el backend de publicaciones.
- Cada tema muestra su descripción, el número real de publicaciones disponibles y la publicación más reciente cuando existe.
- La búsqueda filtra los temas por nombre y descripción.
- «Ver conversaciones» abre el feed comunitario filtrado por la categoría seleccionada y deja esa categoría preseleccionada en el compositor para que una nueva publicación no se etiquete por error.
- Los temas sin publicaciones muestran un estado vacío real y permiten iniciar la primera conversación.
- La página explica expresamente que son temas dentro del feed, no grupos privados ni chats independientes; no se simulan miembros, actividad ni salas.
- Se reutilizan feed, publicaciones y permisos existentes. No se modificó el backend ni el almacenamiento.

**Archivos:**
- Nuevo: `src/features/connections/ConnectionPage.tsx`.
- Modificados: `src/app/CommunityShell.tsx`, `src/app/rebuild.css`.

**Límite de verificación:** la lista de categorías se contrastó con el conjunto de categorías admitidas por `api/community.js`; los cambios y las rutas de integración quedaron escritos en GitHub. No se ejecutó build, pruebas automatizadas ni recorrido en navegador. No se creó Preview ni se modificó `main`.


### Paquete de ingeniería 09 — Navegación integrada, experiencia móvil y PWA

**Navegación y coherencia de categorías**
- Se incorporó una acción común de navegación para las vistas principales y se expone el estado activo mediante `aria-current="page"`.
- Al volver a Comunidad desde otra sección se limpia el filtro temático para recuperar el feed general.
- El acceso al perfil se mantiene en la barra superior, sin comprimir seis destinos en la navegación inferior móvil.
- El compositor ahora ofrece las 11 categorías que el backend admite y que Conectar presenta. Esto cierra la discrepancia anterior entre explorar temas y poder publicar en ellos.
- En pantallas pequeñas se oculta el saludo redundante, se conserva el acceso al perfil y al cierre de sesión, se respetan las áreas seguras del dispositivo y se mejora el área táctil de la navegación inferior.

**Instalación como aplicación**
- Nuevo componente `src/features/pwa/InstallAppButton.tsx`, que captura `beforeinstallprompt` y solo presenta la acción cuando el navegador confirma que la instalación está disponible.
- Se ajustó `public/manifest.webmanifest` con nombre, descripción, identificador, alcance y colores alineados con la interfaz; se eliminó la orientación forzada en vertical.
- Se ajustó `index.html` con tema del navegador, capacidad móvil y apple touch icon.
- Se actualizó `public/sw.js` a caché `the-circle-shell-v2`; navegación con estrategia network-first y fallback al shell, recursos estáticos cache-first y limpieza de versiones anteriores.
- El service worker excluye expresamente `/api/`, por lo que no almacena respuestas autenticadas, medios privados, avatares ni mensajes. La experiencia offline es únicamente el shell estático; no se afirma que el feed o las publicaciones funcionen sin conexión.

**Diseño**
- Se armonizaron los colores de la página Conectar con el sistema cálido de la comunidad y se ajustaron las superficies y textos para mantener contraste en móvil y escritorio.

**Archivos**
- Nuevo: `src/features/pwa/InstallAppButton.tsx`.
- Modificados: `src/app/CommunityShell.tsx`, `src/app/rebuild.css`, `public/manifest.webmanifest`, `public/sw.js`, `index.html`.

**Límite de verificación:** se recuperaron nuevamente los archivos y se comprobaron en el código la coincidencia de las 11 categorías con `CATEGORIES` del backend, la exclusión de `/api/` del service worker y la presencia del componente de instalación. No se ejecutó build, prueba Lighthouse, instalación real ni navegación en dispositivos. No se generó Preview ni se modificó `main`.


### Paquete de ingeniería 10 — Recuperación de carga y continuidad entre secciones

Se reforzó la continuidad de la experiencia ante fallos parciales de red:
- Descubrimiento obtiene directorio y bloqueados de forma independiente; el fallo de una consulta no descarta la otra y ambas tienen reintento.
- Mensajería conserva bandeja o contactos cuando el otro recurso falla y ofrece reintento explícito.
- Historias permite recuperar su listado después de un error de carga.
- Feed muestra carga inicial y recuperación; tras una escritura confirmada, un fallo de refresco se comunica como problema de actualización, no como fallo de publicación/comentario/reacción.
- Los estados de recuperación se adaptan a pantallas pequeñas.

Archivos: `src/features/discovery/DiscoveryPage.tsx`, `src/features/messaging/MessagingPage.tsx`, `src/features/stories/StoriesBar.tsx`, `src/app/CommunityShell.tsx`, `src/app/rebuild.css`.

Límite: no se ha ejecutado build ni navegador. El paquete está escrito en `ux/package-01-entry`; no se ha desplegado ni integrado en `main`.


## Paquete 11 — Perfil personal completo y resiliente

- El perfil incorpora un indicador de completitud derivado de cinco elementos reales: alias, ciudad, presentación, intereses y avatar. No exige completar todos los campos ni bloquea el uso de la comunidad.
- La lista de elementos pendientes permite entender qué información falta sin imponerla.
- La carga de avatar confirma el éxito a partir de la respuesta de escritura del endpoint. Ya no depende de una segunda consulta `me` para mostrar el éxito, evitando informar un falso fallo cuando la imagen ya fue almacenada.
- Tras subir el avatar, el estado compartido del miembro se actualiza localmente y el avatar se refresca con una versión de URL. Si la imagen no puede renderizarse, vuelve a mostrarse la inicial del alias.
- Los campos de intereses personales y límites conservan sus controles de visibilidad independientes; no se cambió el contrato de privacidad del backend.
- No se añadió exposición pública nueva ni se modificaron datos persistentes.


## Paquete 12 — Identidad navegable desde publicaciones y comentarios

- Los nombres de autor en el feed y en los comentarios se convierten en accesos al perfil público correspondiente.
- Si la autoría corresponde al miembro autenticado, el acceso abre su propio perfil editable; no se consulta el endpoint público que deliberadamente rechaza perfiles propios.
- La respuesta del feed incluye indicadores de avatar del autor y de cada comentarista, calculados desde los registros activos. Los archivos siguen sirviéndose por el endpoint privado de avatar, que verifica sesión, estado y bloqueos en ambos sentidos.
- Desde un perfil abierto desde el feed, el retorno conduce a la conversación original. Si se bloquea a esa persona, se actualiza el feed y se vuelve a Comunidad.
- El endpoint de feed continúa filtrando publicaciones y comentarios de miembros inactivos o bloqueados. No se exponen campos personales adicionales.


## Paquete 13 — Denuncia privada y controles de seguridad comunitaria

- Desde cada publicación y comentario de otra persona, el miembro autenticado puede abrir un formulario de denuncia.
- Motivos guiados: acoso/intimidación, consentimiento y límites, discriminación/odio, exposición de privacidad, contenido no solicitado, spam/fraude/suplantación y otro.
- El detalle es opcional y limitado; la denuncia se envía al endpoint autenticado existente y queda almacenada en el registro privado de denuncias.
- La interfaz confirma la recepción solo después de la respuesta satisfactoria del servidor y permite reintentar si falla.
- El backend rechaza denuncias sobre contenido propio, contenido oculto/inexistente y comentarios cuyo identificador de publicación no coincide con el registro.
- La revisión y moderación continúan restringidas al control administrativo del servidor; la interfaz de miembros no recibe facultades de moderación.
- Alcance: denuncias de publicaciones y comentarios. No se implementa denuncia de perfiles, historias o mensajes en este paquete.


### 2026-12-25 — Entregable A: primera integración visual de entrada y editorial

**Cambios incorporados en `ux/package-01-entry`:**
- La pantalla de acceso ahora explica tres atributos concretos de la comunidad: libertad, conexión y privacidad.
- Los cuatro artículos editoriales tienen una imagen asociada del inventario visual del repositorio.
- La portada editorial, las tarjetas de biblioteca y la lectura individual muestran esos recursos reales en lugar de depender únicamente de composiciones geométricas genéricas.
- Se añadieron tratamientos de recorte, contraste y adaptación móvil para las imágenes editoriales.
- No se modificaron API, autenticación, datos de miembros ni almacenamiento.

**Archivos:** `src/app/AccessScreen.tsx`, `src/app/rebuild.css`, `src/features/editorial/EditorialPage.tsx`, `src/features/editorial/editorialContent.ts`.

**Commits de esta integración:** `2b9ee7651273eb708d2f2a10f822eb0cc4b9ddc7`, `3aa8430822e4fc0828cbab2a382568fe71b8b68f`, `e8edd9ec9a35388abb11e9c088bf0ccf24d1b58f`, `97eb7457b0345402c41aa78f34b13326ee5bf217`.

**Verificación:** se comprobó estáticamente que las cuatro rutas de imagen existen en el árbol del repositorio y que cada artículo declara su recurso. No se ejecutó build ni recorrido de navegador. Estado: cambios escritos; validación de ejecución pendiente.

- Se hizo explícito en el texto de acceso que THE CIRCLE trata sobre deseo, placer, curiosidad y vínculos entre personas adultas; los perfiles sin ciudad ya no aparecen etiquetados automáticamente como Santiago.


### Integración visual adicional de la experiencia comunitaria — 25-12-2026

- El directorio temático de Conectar ahora utiliza imágenes reales del repositorio para distinguir visualmente sus categorías, con recorte adaptable y carga diferida. Se reutilizan recursos de `public/assets/editorial` y `public/assets/subgroups`; no se introducen imágenes externas.
- El perfil propio deja de presentar `Santiago · THE CIRCLE` como ubicación predeterminada. Si la persona no indicó ciudad, se muestra `Ubicación no compartida`, en coherencia con el criterio aplicado al directorio y a los perfiles públicos.
- Verificación realizada: inspección estática de los cambios y comprobación de rutas de imágenes contra el inventario del árbol Git. No equivale a compilación ni a prueba visual en navegador.

- La navegación inferior móvil utiliza ahora el mismo controlador que la navegación lateral: al volver a Comunidad restablece el filtro general y al cambiar de sección limpia el perfil público contextual cuando corresponde. Esto evita conservar estados de navegación obsoletos entre secciones.

- El feed no se sustituye por una pantalla de carga al actualizarse si ya existen publicaciones: mantiene el contenido disponible y muestra el estado de actualización por separado. La navegación móvil también expone `aria-current="page"` para identificar la sección activa a tecnologías de asistencia.


## Paquete 14 — Gestión de publicaciones y madurez comunitaria

### Gestión de publicaciones (implementado en rama)
- El autor puede abrir una edición inline desde su propia publicación.
- Puede modificar el texto y la categoría, conservar la imagen, quitarla o sustituirla por otra imagen optimizada.
- La edición se valida en la API contra `authorId`; el servidor no permite modificar publicaciones ajenas aunque se invoque el endpoint directamente.
- El autor puede eliminar su publicación tras confirmación. La operación limpia comentarios y reacciones vinculados antes de retirar el registro principal, para que un fallo parcial pueda reintentarse sin perder el registro padre.
- Se registra la marca temporal `editedAt` y la interfaz confirma el resultado solo tras la respuesta de servidor.
- No se implementa todavía edición/eliminación individual de comentarios ni herramientas administrativas adicionales en esta entrega.

### Benchmark de plataformas adultas y comunidades maduras
Fuentes oficiales:
- FetLife: pestañas Following / For You / Events y feeds independientes para comunidades. https://fetlife.com/help/what-are-the-tabs-in-my-activity-feed
- FetLife: ordenación Popular / Hot / Newest, filtros de contenido y salida de comunidades. https://fetlife.com/help/how-do-communities-work
- FetLife: grupos abiertos/cerrados, aprobación de miembros y privacidad de discusiones. https://fetlife.com/help/what-are-the-main-differences-between-a-closed-group-and-a-public-group
- FetLife: silenciar como filtro personal, distinto del bloqueo recíproco. https://fetlife.com/help/what-s-the-difference-between-muting-and-blocking
- AdultFriendFinder: blogs editables, ocultables y eliminables. https://help.adultfriendfinder.com/knowledgebase/creating-a-blog/
- AdultFriendFinder: grupos con anfitriones, moderadores, reglas y permisos para publicar. https://adultfriendfinder.com/community/help

### Brechas de THE CIRCLE frente a esos referentes
- La taxonomía de categorías de publicaciones y la sección Temas ayudan a descubrir conversaciones, pero aún no constituyen grupos con identidad, membresía, privacidad, responsables, reglas y feed independiente.
- El feed actual es principalmente cronológico/general; faltan vistas Following y For You, filtros de formato y ordenación por popularidad/actividad.
- Bloquear ya existe; silenciar es una acción distinta que debería ocultar publicaciones de una persona, tema o etiqueta sin romper una conexión ni notificar al otro miembro.
- Falta control granular de audiencia por publicación y por medio adjunto.
- Falta gestión de grupos: crear/solicitar ingreso, grupo abierto/cerrado, anfitrión/moderadores, permisos de publicación, reportes y transferencia/retiro de grupos inactivos.
- Mantener separados el feed social, Noticias (actualidad externa) y Editorial (contenido propio de THE CIRCLE).

### Secuencia de producto recomendada
1. Verificar edición/eliminación en navegador con una cuenta autora y una cuenta distinta, incluidos los intentos de editar/borrar contenido ajeno.
2. Diseñar el modelo de grupos reales y sus permisos antes de sumar más categorías.
3. Implementar privacidad granular y silenciamiento separado del bloqueo.
4. Añadir Following / For You / filtros y ordenación, una vez que existan relaciones y membresías fiables.
5. Incorporar eventos únicamente con ubicación/privacidad y moderación apropiadas.

**Límite de evidencia:** el benchmark se basa en documentación pública oficial; no equivale a una auditoría interna de las plataformas. La compilación del paquete de publicaciones debe validarse en el despliegue que contenga el commit final. No se ha ejecutado una prueba destructiva de edición/eliminación sobre cuentas de producción.


## Paquete 15 — Comunidades temáticas persistentes

THE CIRCLE incorpora una capa de comunidades reales, independiente de las categorías del feed general.

### Modelo funcional
- Comunidad: identificador, nombre, descripción, reglas, responsable creador, modalidad de ingreso y estado.
- Membresía: responsable, moderador o miembro; estado activo.
- Solicitud de ingreso: pendiente, aceptada o rechazada, con fecha y responsable que resolvió.
- Publicación: conserva su categoría, pero puede pertenecer a un grupo mediante `groupId`.

### Privacidad y permisos
- Las publicaciones de grupo no aparecen en el feed general.
- El feed de un grupo requiere membresía activa.
- La lectura de imágenes de publicaciones de grupo también verifica membresía en el servidor.
- El ingreso puede ser abierto o requerir aprobación.
- La salida voluntaria está disponible para miembros y moderadores; el responsable debe transferir la propiedad antes de salir.

### Interfaz
- Nuevo apartado Grupos en navegación principal.
- Directorio de comunidades con descripción, cantidad de miembros y modalidad de ingreso.
- Vista de grupo con reglas, solicitudes de ingreso para responsables/moderadores, formulario de publicación y feed propio.
- Creación de grupos desde la propia comunidad.

### Límites conocidos de esta primera versión
- El rol de moderador está contemplado en permisos, pero aún no existe una interfaz para asignarlo.
- No hay transferencia de propiedad, invitación por enlace, feed de actividad de grupos, filtros Popular/Recientes ni buscador avanzado.
- El compositor de grupo publica texto; no permite todavía adjuntar imágenes.
- Las categorías actuales continúan existiendo como clasificación de publicaciones, no como sustituto de comunidades.


> **Aviso de vigencia — 2026-12-28:** las secciones 4 y 5 anteriores contienen una fotografía operativa del 25 de diciembre y ya no describen con precisión el estado observado. Para el control actual, prevalece la sección 9 y el inventario registrado en `BITACORA_DE_AUDITORIAS.md`. No aplicar instrucciones antiguas de rama o despliegue sin volver a verificarlas.

## 9. Reconciliación operativa — 2026-12-28

### Fuente de verdad

- Repositorio: `alcivarconsultoresec-lang/THE-CIRCLE`.
- Rama predeterminada de GitHub: `main`.
- Rama que contiene el último código desplegado observado: `feat/image-generation-comfyui`.
- URL pública única para miembros y pruebas generales: **https://the-circle-community.vercel.app/**.
- Proyecto Vercel: `the-circle-community`.
- Deployment de producción observado: `the-circle-community-mgn1wd9zr.vercel.app`, estado `READY`, commit `50b01132de4b52457a02ea97d58efbb336a57d35`.
- La URL estable y la URL técnica del deployment respondieron HTTP 200 y entregaron el mismo HTML durante esta auditoría.

### Inventario real de ramas

GitHub devolvió ocho ramas. Además de `main` y la rama activa, existen seis ramas con trabajo histórico o aislado:

| Rama | Comparación contra `main` | Tratamiento |
|---|---|---|
| `feat/image-generation-comfyui` | +71 / -1; 21 archivos distintos | Trabajo activo observado |
| `deploy/render-preview-2026-12-27` | +20 / -2; 11 archivos distintos | Preservar y revisar |
| `editorial-adulto-2026-12-27` | +18 / -1; 12 archivos distintos | Preservar y revisar |
| `fix/storage-guardrails` | +1 / -294; 1 archivo distinto | Preservar y revisar backend |
| `ux/community-first` | -286; sin commits exclusivos en la comparación | Candidata a archivo, no eliminada |
| `ux/newsroom-fullbleed-2026-12-27` | +33 / -2; 14 archivos distintos | Preservar y revisar |
| `ux/package-01-entry` | +10 / -35; 4 archivos distintos | Preservar y revisar |
| `main` | Rama predeterminada | No modificar sin aprobación |

Los valores de comparación son una fotografía anterior a la actualización documental y pueden variar con nuevos commits. Una rama divergente no es necesariamente obsoleta: puede contener trabajo único. No borrar ni fusionar por nombre, fecha o apariencia.

### Control de URL y despliegues

- Solo `https://the-circle-community.vercel.app/` se considera URL pública canónica.
- Los dominios con sufijos aleatorios son URLs de despliegue técnico, no direcciones para compartir.
- La API de dominios devolvió un dominio verificado para el proyecto. Los alias adicionales observados en metadatos de Vercel no se promocionan como URLs oficiales.
- Un estado `READY` o una respuesta HTTP 200 no certifica registro, inicio de sesión, carga de imágenes, feed, comentarios, mensajería ni controles de privacidad.
- Vercel devolvió `live: false` en metadatos del proyecto mientras el deployment de producción estaba `READY` y las URLs respondían 200. Registrar la discrepancia y verificarla; no concluir que el sitio está caído ni que todo funciona.
- La documentación anterior sobre una rama única `ux/package-01-entry` y su regla de builds no coincide con el deployment más reciente observado, originado en `feat/image-generation-comfyui`. No asumir que el Ignored Build Step descrito sigue configurado.

### Protocolo de limpieza seguro

1. Mantener una sola URL pública canónica.
2. Mantener `main` como rama predeterminada; declarar explícitamente cuál es la rama activa de trabajo.
3. Revisar los cambios exclusivos de cada rama antes de archivarla o eliminarla.
4. Revisar la configuración de dominios y aliases antes de retirar cualquier dominio.
5. No borrar despliegues, ramas, datos de miembros ni archivos persistentes sin autorización expresa.
6. Registrar cada liberación con rama, commit, estado, URL canónica y pruebas funcionales ejecutadas.
7. No llamar “versión probada” a una URL por el solo hecho de que responda HTTP 200.

### Estado al cierre de esta reconciliación

- README actualizado con URL canónica, rama predeterminada, rama activa e inventario de ramas.
- Bitácora actualizada con evidencia y diferencias observadas.
- No se eliminaron ramas, despliegues, dominios ni datos.
- La limpieza destructiva queda suspendida hasta clasificar el trabajo único de las ramas divergentes.
