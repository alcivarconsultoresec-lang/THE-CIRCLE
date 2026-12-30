# Bitácora de auditorías — THE CIRCLE

> Registro acumulativo de auditorías de producto, experiencia de usuario, arquitectura, seguridad y operación.  
> **Criterio de evidencia:** cada observación debe distinguir entre comportamiento comprobado en ejecución, evidencia encontrada en código/configuración e hipótesis pendientes de prueba.

## Registro 001 — Evaluación de experiencia y arquitectura

- **Fecha:** 25 de diciembre de 2026
- **Versión examinada:** Preview del paquete 1
- **Rama:** `ux/package-01-entry`
- **Commit de referencia:** `bcd0b1b0b638da3aea7255b1e197ac4f99680834`
- **URL de Preview:** https://the-circle-community-2htmc5ydi.vercel.app
- **Estado de despliegue observado:** READY
- **Alcance:** revisión del código del frontend, estilos, navegación, API y configuración disponible.
- **Limitación importante:** no se pudo completar un recorrido visual e interactivo en navegador. No se certifican renderizado real, funcionamiento de clics, formularios, responsive, rendimiento percibido ni accesibilidad efectiva.

### 1. Contexto y tratamiento de datos de prueba

El propietario ha indicado que todas las cuentas y publicaciones existentes fueron creadas por él para probar la plataforma mediante distintas cuentas. Todavía no se ha compartido el enlace con participantes externos.

Por tanto:

- Las cuentas actuales se consideran **cuentas de prueba**.
- Las publicaciones, comentarios, reacciones, historias y mensajes existentes se consideran **datos de prueba** salvo que se demuestre lo contrario.
- No deben utilizarse para afirmar adopción, actividad orgánica, retención, equilibrio demográfico, afinidad ni demanda real.
- La actividad de prueba no debe presentarse como actividad de miembros reales.
- Esta auditoría no modificó, eliminó ni migró registros.

### 2. Resumen ejecutivo

THE CIRCLE ya tiene una estructura de aplicación social y no es solamente una página de presentación. El código contempla feed, historias, categorías, perfiles, directorio, mensajería, aprendizaje y colaboraciones.

La dirección de identidad y propósito es coherente con la definición del proyecto: comunidad adulta, libertad, curiosidad, placer, consentimiento y respeto. La combinación editorial de marfil, coral y tonos oscuros es una dirección visual prometedora; su calidad final en pantalla queda pendiente de inspección directa.

**Veredicto de esta revisión:** base de MVP prometedora, pero no se recomienda abrir el registro al público todavía. Las prioridades son mejorar la entrada antes del registro, reforzar la seguridad de las interacciones y preparar la arquitectura de contenido y almacenamiento para crecimiento.

### 3. Identidad, propuesta y primera impresión

**Evidencia examinada en el código y contenido:**

- Mensaje principal: «El deseo nos acerca. El respeto nos conecta».
- Propuesta alrededor de sexualidad, curiosidad y experiencias sin vergüenza.
- Principios de libertad sin presión, consentimiento y privacidad.
- Primera etapa gratuita y límite declarado de 500 miembros.
- Identidad editorial cálida, con paleta marfil/coral y tipografía editorial.

**Evaluación:**

La propuesta está alineada con el propósito de THE CIRCLE y evita la estética genérica de discoteca o club VIP.

**Oportunidad principal:** el visitante debería poder comprender y explorar una muestra representativa de la comunidad antes de entregar sus datos. La entrada actual explica el proyecto, pero no ofrece una experiencia pública suficiente para que alguien vea cómo se conversa, qué contenidos encontrará y qué valor recibe al registrarse.

**Recomendación:** construir una vista pública de bienvenida y muestra curada de contenidos, con llamadas claras a registrarse y sin exponer información personal de miembros.

### 4. Estructura de la experiencia comunitaria

| Área | Evidencia en el código | Evaluación |
|---|---|---|
| Comunidad | Feed, categorías, publicaciones, comentarios y reacciones | Base social presente; falta probar flujos completos |
| Historias | Contenido temporal de 24 horas | Funcionalidad prevista; revisar controles y moderación |
| Explorar | Rutas temáticas y filtros | Organiza temas; no equivale a búsqueda avanzada |
| Conectar | Directorio y perfiles públicos | Descubrimiento inicial; no se observó sistema de solicitudes mutuas |
| Mensajes | Mensajería directa | Requiere controles de contacto y prevención de abuso |
| Perfil | Foto, biografía, intereses y preferencias | Hay controles de visibilidad para deseos y límites |
| Aprender | Contenido estático sobre consentimiento y cuidado | Base educativa; todavía no es un blog editorial independiente |
| Partners | Formulario de colaboración | Encaja con monetización futura; no debe dominar la experiencia comunitaria |

La navegación ofrece varias áreas, pero algunas todavía son más estructuras iniciales que experiencias maduras. No se debe confundir la existencia de una ruta o botón con la finalización de su funcionalidad.

### 5. Seguridad, privacidad y convivencia

THE CIRCLE trata información potencialmente íntima: preferencias, fotografías, límites, conversaciones y datos de perfil. La protección debe formar parte del diseño del producto, no depender únicamente de que una persona bloquee o denuncie después de una mala experiencia.

**Hallazgos observados en el código:**

- Los perfiles contemplan controles de visibilidad para deseos y límites.
- Existe una operación de bloqueo.
- Existe una operación de denuncia para publicaciones y comentarios.
- La mensajería permite contacto directo entre miembros.
- El registro solicita una declaración de mayoría de edad; no se observó verificación efectiva de edad.
- No se encontró un flujo de verificación de correo en el registro examinado.
- No se encontró un flujo de recuperación de contraseña en la revisión realizada.
- Hay operaciones administrativas para consultar denuncias, pero no se identificó una interfaz de moderación completa en la experiencia examinada.

**Prioridades:**

1. Incorporar controles de contacto: limitar quién puede iniciar conversaciones, permitir solicitudes y dar control al destinatario.
2. Diseñar un proceso operativo de moderación: cola de denuncias, revisión, resolución, escalamiento y trazabilidad.
3. Definir políticas claras sobre imágenes íntimas, contenido no consentido, suplantación, acoso y publicación de datos personales.
4. Evaluar verificación de correo y mecanismos proporcionales de garantía de edad, sin recolectar más datos sensibles de los necesarios.
5. Probar bloqueo y denuncia desde la perspectiva de ambas partes y confirmar qué contenido deja de ser visible.
6. Explicar con precisión qué información es pública, visible solo para miembros o privada.

**Criterio de producto:** no abrir mensajería irrestricta al público sin salvaguardas suficientes. La experiencia debe minimizar contactos no solicitados, especialmente para miembros que podrían recibir una cantidad desproporcionada de mensajes.

### 6. Arquitectura técnica y capacidad de crecimiento

**Arquitectura identificada:**

- Frontend: React, TypeScript y Vite.
- Backend: funciones serverless de Vercel.
- Persistencia de registros y medios: Vercel Blob.
- Autenticación: contraseñas derivadas con scrypt, sesiones firmadas y cookies HttpOnly según el código examinado.
- Registros JSON cifrados antes de almacenarse, según la implementación examinada.

**Riesgos y limitaciones detectados en el código:**

1. **Feed y consultas relacionadas:** se recupera un conjunto limitado de publicaciones y se consultan comentarios/reacciones asociados. La estrategia puede aumentar el número de lecturas y el tiempo de respuesta al crecer.
2. **Carga inicial:** la interfaz solicita varias colecciones —perfil, feed, directorio, bloqueos, historias y mensajes— al entrar. Conviene priorizar y cargar por demanda.
3. **Capacidad de 500 miembros:** la comprobación de capacidad y la creación de cuenta no parecen formar una única operación atómica. Dos registros simultáneos podrían superar el límite.
4. **Eliminación de cuenta:** el proceso recorre colecciones con límites y silencia errores de borrado. No garantiza por sí solo la eliminación completa de todos los datos relacionados.
5. **Imágenes y almacenamiento:** se observan límites de tamaño y procesamiento de imágenes, pero se necesita una política de cuotas por miembro, límites de frecuencia, moderación y control del consumo total.
6. **Escalabilidad:** Blob puede servir como almacenamiento de objetos, pero no sustituye una base de datos transaccional para relaciones, consultas, paginación, índices y concurrencia cuando la comunidad crezca.

**Recomendación arquitectónica:** no es necesario sobredimensionar el MVP. Sí conviene definir desde ahora límites de uso, paginación, índices, concurrencia, eliminación verificable y observabilidad. Antes de crecer más allá de una prueba controlada, evaluar una base de datos relacional para entidades y relaciones, manteniendo almacenamiento de objetos para imágenes.

### 7. Accesibilidad y calidad de interfaz

**Buenas bases observadas en el código:**

- Etiquetas semánticas y nombres de navegación en algunas áreas.
- Estilos de foco visible.
- Preferencia de movimiento reducido.
- Controles nativos de formulario en varias pantallas.

**Pendiente de verificación real:**

- Navegación completa con teclado.
- Orden y visibilidad del foco.
- Etiquetas accesibles y mensajes de error asociados a campos.
- Contraste de texto y controles.
- Tamaños de objetivos táctiles.
- Lectura con lector de pantalla.
- Reflow y zoom en móvil.
- Comportamiento en distintos tamaños de pantalla.
- Carga, recorte y proporción de imágenes.
- Estados vacíos, errores, carga y confirmación.

No se declara conformidad WCAG sin pruebas del sitio renderizado.

### 8. Evaluación resumida

| Dimensión | Juicio de esta revisión | Evidencia |
|---|---|---|
| Claridad del propósito | Buena dirección | Texto y estructura examinados |
| Identidad visual | Prometedora | Tokens y estilos; sin inspección visual en navegador |
| Navegación | Estructura amplia | Componentes y rutas examinados |
| Flujos de usuario | No certificados | Sin recorrido interactivo |
| Privacidad | Parcial | Controles encontrados; faltan garantías y pruebas |
| Seguridad comunitaria | Insuficiente para apertura pública | Mensajería, moderación y controles examinados |
| Arquitectura MVP | Adecuada con límites | Código frontend y API examinados |
| Escalabilidad | Requiere mejoras | Consultas, límites y persistencia examinados |
| Accesibilidad | Parcialmente preparada | Estilos y marcado; sin auditoría WCAG |
| Adopción y actividad | No evaluable | Registros actuales son pruebas del propietario |

### 9. Decisiones y prioridades resultantes

Orden de trabajo recomendado:

1. **Completar la auditoría visual e interactiva** en Preview, en móvil y escritorio, con acceso de revisión habilitado. Probar registro, inicio de sesión, navegación, publicación, carga de imagen, comentarios, reacciones, perfiles, bloqueo, denuncias y mensajes.
2. **Cerrar la experiencia de entrada:** vista pública convincente, muestra de comunidad y explicación transparente del valor de registrarse.
3. **Fortalecer convivencia y privacidad:** controles de contacto, moderación operativa, visibilidad de perfil y procedimientos de denuncia.
4. **Completar la experiencia social:** búsqueda y descubrimiento, estados vacíos, notificaciones y relaciones entre miembros.
5. **Mejorar la arquitectura de contenido:** paginación, carga por demanda, límites de almacenamiento, concurrencia y eliminación verificable.
6. **Auditar accesibilidad y responsive** con herramientas y pruebas reales.
7. **Abrir progresivamente** a un grupo pequeño de participantes externos, con consentimiento informado y medición de actividad real separada de los datos de prueba.

### 10. Fuentes y estándares de referencia

- [W3C — Web Content Accessibility Guidelines (WCAG) 2.2](https://www.w3.org/TR/WCAG22/)
- [OWASP — Authentication Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Authentication_Cheat_Sheet.html)
- [OWASP — File Upload Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/File_Upload_Cheat_Sheet.html)
- [eSafety Commissioner — Safety by Design](https://www.esafety.gov.au/industry/safety-by-design)

### 11. Límites de esta auditoría

Esta entrada documenta una revisión estática de código y configuración. No afirma que se hayan ejecutado pruebas de navegador, pruebas de carga, pruebas de penetración, pruebas de accesibilidad ni pruebas reales de registro. Los hallazgos sobre comportamiento deben confirmarse en ejecución antes de considerarse cerrados.

---

## Plantilla para próximas auditorías

### Registro NNN — [Nombre de la auditoría]

- **Fecha:**
- **Versión / commit:**
- **URL y entorno:**
- **Tipo:** visual / usabilidad / funcional / seguridad / arquitectura / rendimiento / accesibilidad
- **Alcance y método:**
- **Datos utilizados:** pruebas / participantes reales / mixtos

#### Hallazgos
| ID | Hallazgo | Evidencia | Severidad | Estado |
|---|---|---|---|---|

#### Recorrido y experiencia
- Entrada:
- Navegación:
- Tareas completadas:
- Fricciones:
- Accesibilidad:
- Móvil y escritorio:

#### Decisiones
- 

#### Correcciones verificadas
- 

#### Pendientes de prueba
- 

#### Conclusión
- 


---

## Registro 002 — Auditoría integral de repositorio, ramas y despliegues

- **Fecha:** 25 de diciembre de 2026
- **Rama auditada:** `ux/package-01-entry`
- **Commit de referencia de la rama:** `bcd0b1b0b638da3aea7255b1e197ac4f99680834`
- **Proyecto Vercel:** `the-circle-community`
- **Método:** inspección de GitHub (ramas, commits, árbol, archivos y comparaciones) y consultas de Vercel (proyecto, despliegues, dominios, variables de entorno y eventos de compilación).
- **Tipo:** inventario / arquitectura / despliegues / revisión estática.
- **Cambios realizados durante la auditoría:** ninguno en código, ramas, despliegues o datos. Esta actualización documental sí añade el presente registro.

### 1. Inventario de ramas y divergencia

En el momento de la consulta se identificaron cuatro ramas relevantes:

| Rama | Diferencia reportada respecto de `main` | Observación |
|---|---:|---|
| `main` | Base | Rama predeterminada y referencia de producción |
| `ux/package-01-entry` | 12 commits adelante | Rama examinada para el paquete de experiencia |
| `ux/community-first` | 8 commits adelante | Línea anterior de trabajo de comunidad |
| `fix/storage-guardrails` | 1 commit adelante | Cambio aislado de límites y limpieza de almacenamiento |

La divergencia confirma que los cambios no están consolidados en una sola línea. Los cambios del paquete de UX afectan también `api/community.js`; por ello, la separación frontend/backend no es absoluta. La rama de guardrails contiene cambios de API que no se deben asumir presentes en producción.

**Precaución:** los conteos son una fotografía de la consulta y deben recalcularse antes de cualquier merge. No se declara que las ramas estén limpias, integradas o listas para fusionar.

### 2. Inventario de despliegues

Se consultaron dos páginas del historial de Vercel, con un total de 135 registros visibles en el conjunto recuperado:

| Estado | Cantidad |
|---|---:|
| READY | 85 |
| CANCELED | 30 |
| ERROR | 20 |
| **Total** | **135** |

Distribución por referencia Git reportada por Vercel:

| Rama | Despliegues |
|---|---:|
| `main` | 122 |
| `ux/package-01-entry` | 4 |
| `ux/community-first` | 8 |
| `fix/storage-guardrails` | 1 |
| **Total** | **135** |

Los despliegues `READY` indican que Vercel completó el proceso de despliegue, no que los flujos de producto hayan pasado pruebas funcionales. Los despliegues `ERROR` y `CANCELED` permanecen en el historial y no deben confundirse con versiones actualmente servidas.

**Protección de Preview:** el proyecto tiene SSO habilitado para previews. Esto limita los recorridos anónimos externos; un estado `READY` no elimina esa barrera.

### 3. Eventos de compilación

Los registros disponibles de despliegues fallidos muestran fallos durante `npm run build`, con mensajes asociados a TypeScript e integración de componentes. Entre los patrones reportados se encuentran:

- sintaxis TypeScript inválida;
- tipos incompatibles entre callbacks y funciones;
- propiedades usadas por la interfaz que no estaban declaradas en los tipos;
- imports de componentes no disponibles;
- variables declaradas pero no utilizadas.

No se debe asumir que todos los 20 fallos corresponden a una misma causa raíz. Para cerrar este punto se requiere agrupar cada despliegue por commit y conservar el error principal de cada build. Tampoco se debe inferir que el código actual sigue fallando por el hecho de que una versión histórica falló.

### 4. Estructura del repositorio en la rama examinada

El árbol recuperado contiene, entre otros:

- `api/community.js`: API serverless concentrada en un único archivo.
- `src/`: aplicación React/TypeScript y estilos.
- `public/assets/brand/`: logotipos, isotipos y favicon.
- `public/assets/editorial/`: imágenes editoriales y de comunidad.
- `public/assets/originales/`: archivos originales de trabajo y variantes.
- `public/assets/subgroups/`: recursos de subgrupos.
- `public/`: recursos estáticos y herramientas auxiliares.
- `package.json` y `package-lock.json`: scripts y dependencias.
- `vercel.json`: configuración de despliegue.
- `PRODUCT_ARCHITECTURE.md`, `INVENTARIO_RECURSOS.md` y esta bitácora: documentación de proyecto.

La existencia de archivos dentro de `public/` implica que son candidatos a formar parte del artefacto público del sitio, salvo exclusión específica del build. Se debe revisar con especial cuidado la carpeta de originales, archivos de prueba y paneles administrativos antiguos antes de considerar saneado el paquete público.

### 5. Componentes y módulos funcionales inspeccionados estáticamente

Se revisaron referencias de implementación para:

- registro, inicio de sesión y sesión;
- perfil y preferencias;
- directorio y visibilidad;
- feed, publicaciones, comentarios y reacciones;
- historias con caducidad;
- mensajería;
- bloqueo y denuncias;
- operaciones administrativas;
- solicitudes de partners;
- cierre y eliminación de cuenta.

La revisión previa también identificó el archivo `public/community-admin.html`. Su presencia en el árbol debe considerarse deuda heredada hasta determinar si está enlazado, desplegado y protegido como se espera.

### 6. Riesgos técnicos a mantener abiertos

| ID | Riesgo | Severidad preliminar | Estado |
|---|---|---|---|
| ARC-01 | API concentrada en un único archivo, con alto acoplamiento | Media | Abierto |
| ARC-02 | Consultas de feed y relaciones pueden crecer en coste/latencia | Alta al crecer | Abierto |
| SEC-01 | Mensajería directa sin solicitud/aceptación previa | Alta | Abierto |
| SEC-02 | Controles antiabuso y limitación de intentos no evidenciados | Alta | Pendiente de inspección completa |
| SEC-03 | Confirmación +18 declarativa, no verificación de edad | Alta | Abierto |
| SEC-04 | Recuperación de contraseña y verificación de correo no identificadas en el flujo | Alta | Abierto |
| DAT-01 | Eliminación de cuenta no demuestra borrado íntegro de todos los objetos | Alta | Abierto |
| DAT-02 | Límite de capacidad no atómico ante registros simultáneos | Media/alta | Abierto |
| STO-01 | Guardrails de almacenamiento están en rama separada | Alta | No integrado |
| OPS-01 | Panel administrativo heredado en `public/` | Alta | Pendiente de determinar exposición/uso |
| DOC-01 | README y documento rector no describen el mismo modelo operativo | Media | Abierto |
| QA-01 | No se identificó una suite automatizada de pruebas en la inspección inicial | Alta | Pendiente de inventario exhaustivo |

La severidad es preliminar y no equivale a una vulnerabilidad explotada. Los riesgos de seguridad requieren prueba controlada y revisión de controles completos antes de emitir un dictamen definitivo.

### 7. Configuración Vercel y secretos

Se inspeccionó el inventario de variables de entorno sin exponer ni copiar valores secretos. Aparecen nombres asociados a credenciales y administración heredada. Se debe determinar para cada variable:

- entornos donde está habilitada;
- si la referencia de código actual la consume;
- si pertenece a una función todavía desplegada;
- si es redundante o puede retirarse mediante un cambio controlado.

No se incluye ningún valor secreto en esta bitácora. No se modificaron variables.

### 8. Límites y correcciones de alcance

- La auditoría de ramas y despliegues es una fotografía temporal, no una prueba de equivalencia de contenido.
- La inspección estática no certifica que un endpoint sea explotable ni que un flujo funcione en navegador.
- Los errores de builds históricos no demuestran que el commit actual tenga esos errores.
- Los datos existentes de cuentas y publicaciones son datos de prueba del propietario, según la declaración del proyecto; no constituyen adopción externa.
- No se realizaron merges, eliminaciones, cambios de configuración, limpiezas ni despliegues.

### 9. Próximo paquete de auditoría: inventario de frontend y recursos

Continuar sobre el mismo commit de referencia, sin crear ramas ni modificar código:

1. Enumerar todos los archivos de `src/`, componentes, páginas, hooks, utilidades y hojas de estilo.
2. Construir un mapa de dependencias: entrada de aplicación → layouts → páginas → componentes → servicios/API.
3. Identificar rutas, estados, modales, formularios, botones y acciones; distinguir controles funcionales de elementos visuales.
4. Inventariar todos los recursos gráficos por carpeta, tamaño, formato y referencias desde el código.
5. Revisar imágenes duplicadas, originales de trabajo y recursos no utilizados.
6. Inspeccionar CSS global, tokens, breakpoints, responsive, tipografía, contraste y reglas de movimiento.
7. Registrar por componente: archivo, responsabilidad, dependencias, estados, acciones, endpoint asociado, riesgo y pruebas pendientes.

**Criterio de cierre:** ningún módulo se marca como auditado por el mero hecho de haber localizado su archivo. Debe existir evidencia de su implementación y, cuando corresponda, prueba en ejecución.



---

## Registro 003 — Inventario del frontend, sistema visual, PWA y recursos

- **Fecha:** 25 de diciembre de 2026
- **Rama / commit:** `ux/package-01-entry` / `bcd0b1b0b638da3aea7255b1e197ac4f99680834`
- **Método:** lectura de todos los archivos de entrada del frontend, archivo principal de página, estilos globales y de secciones, manifiesto, service worker, panel administrativo estático y árbol Git recursivo.
- **Tipo:** inventario de microcomponentes / arquitectura frontend / recursos / revisión estática.
- **Cambios de producto:** ninguno.

### 1. Inventario de código

El árbol recuperado contiene 64 archivos en total, de los cuales 7 están bajo `src/`:

| Archivo | Tamaño aproximado | Responsabilidad |
|---|---:|---|
| `src/main.tsx` | 467 B | Entrada React, CSS global y registro de service worker |
| `src/App.tsx` | 1.1 KB | Router, carga lazy de página, MotionConfig y Lenis |
| `src/components/LenisProvider.tsx` | 1.3 KB | Scroll suave, hash y preferencia de movimiento reducido |
| `src/pages/MembersPage.tsx` | 56.8 KB | Experiencia de acceso y aplicación social completa |
| `src/styles/tokens.css` | 2.2 KB | Paleta, tipografía, escala, espaciado y capas |
| `src/styles/global.css` | 5.2 KB | Reset, tipografía base, botones y accesibilidad base |
| `src/styles/sections.css` | 88.5 KB | Estilos de landing heredados y aplicación comunitaria |

**Observación de arquitectura:** la experiencia social se concentra en un solo componente de aproximadamente 498 líneas y 56.8 KB. El archivo contiene estado, llamadas a API, formularios, lógica de imagen, directorio, feed, mensajes, perfil y composición de vistas. Esto hace más difícil probar microcomponentes, aislar errores y modificar una sección sin efectos colaterales. Es deuda de mantenibilidad; no es por sí sola una falla funcional.

### 2. Enrutamiento y navegación

Rutas principales identificadas:

- `/` y `/miembros/*` montan el mismo componente `MembersPage`.
- Las secciones se determinan leyendo el último segmento de la ruta.
- Se reconocen: `comunidad`, `explorar`, `aprender`, `partners`, `conectar`, `mensajes`, `perfil` y `descubrir`.
- Los perfiles públicos usan `/miembros/persona/:id`.
- Las rutas desconocidas redirigen a `/` desde el router, mientras que segmentos desconocidos dentro de `/miembros/*` muestran un estado de no disponibilidad.

**Hallazgo UX-MOB-01 — Navegación móvil con cinco destinos en cuatro columnas.** El marcado de `circle-mobile-nav` contiene cinco botones (Aprender, Comunidad, Explorar, Conectar y Mensajes), pero la regla CSS principal declara `grid-template-columns: repeat(4,1fr)`. El quinto elemento puede pasar a una segunda fila dentro de una barra fija. Se debe corregir el diseño o priorizar cuatro destinos y ofrecer el quinto por otra vía. Severidad preliminar: alta para usabilidad móvil. No se modificó CSS.

**Hallazgo UX-NAV-02 — Menú de escritorio y navegación móvil no son equivalentes.** La interfaz ofrece un conjunto de destinos distinto en la barra móvil. Se requiere verificar consistencia, visibilidad de estado activo y acceso a Perfil/Partners en móvil. Pendiente de prueba visual.

### 3. Inventario de microcomponentes y acciones detectadas

El componente principal contiene, al menos, los siguientes bloques funcionales:

| Bloque | Elementos y estados observados | Acciones / dependencias |
|---|---|---|
| Acceso | Registro/login, confirmación +18, errores y avisos | `me`, `register`, `login` |
| Navegación de aplicación | Sidebar, cabecera móvil, navegación inferior | React Router |
| Historias | Composer, archivo de imagen, lista y estado vacío | `stories`, `story`, `media` |
| Composer de publicación | Categoría, texto, imagen, contador y botón | `post`, `media`, `feed` |
| Feed | Tarjetas, autor, categoría, contenido, imagen, reacciones y comentarios | `feed`, `react`, `comment`, `report` |
| Directorio | Tarjetas de persona, intereses, avatar y acciones | `members`, `block`, `unblock` |
| Perfil público | Datos visibles, mensaje y bloqueo | `member-profile`, `message`, `block` |
| Perfil propio | Alias, bio, ciudad, intereses, deseos, límites y visibilidad | `profile`, `avatar`, `blocked`, `delete-account` |
| Mensajes | Selector de destinatario, editor y threads | `inbox`, `message` |
| Aprender | Cuatro artículos educativos estáticos | Navegación interna |
| Explorar | Tarjetas de categorías y contador de publicaciones | Filtro del feed |
| Partners | Formulario y estado de envío | `partner-inquiry` |
| Estados transversales | Loading, busy, error, notice, empty states | Estado React y respuestas API |

Conteos aproximados obtenidos por análisis estático del archivo: 47 referencias a hooks, 89 atributos de eventos, 8 formularios, 58 botones, 13 etiquetas `img`, 23 etiquetas `label`, 42 encabezados y 10 secciones semánticas. Son conteos de marcado/código, no una evaluación de accesibilidad ni de interacción efectiva.

### 4. Sistema visual y CSS

- `tokens.css` define marfil, carbón, coral, terracota y cobalto; escalas tipográficas fluidas; espaciado y capas.
- `global.css` define reset, tipografía base, foco visible y movimiento reducido.
- `sections.css` contiene 2.598 líneas y 49 bloques `@media` detectados.
- El archivo de secciones contiene una gran cantidad de selectores de landing editorial (hero, universe, interests, community mosaic, culture, join, article, etc.) que no aparecen en el JSX de la aplicación social auditada.

**Hallazgo CSS-01 — Hoja de estilos monolítica con estilos heredados.** El archivo combina estilos de la landing anterior y de la aplicación comunitaria. Esto dificulta conocer qué reglas afectan cada pantalla, detectar overrides y controlar regresiones responsive. Recomendar separar estilos por sistema/base y por área funcional después de cerrar la auditoría visual.

**Hallazgo CSS-02 — Posibles reglas duplicadas/sobrescritas.** Se observan múltiples bloques responsive para `circle-mobile-nav`, `circle-mobile-header` y otras clases en diferentes zonas del archivo. No se declara que sean defectuosos sin computar la cascada completa, pero requieren consolidación y prueba por breakpoint.

**Hallazgo CSS-03 — Clases no conciliadas.** El análisis de coincidencia simple JSX/CSS no encontró selectores directos para `circle-discovery-composer`, `circle-topic-image-grid` y `topic-orb--rose`. Como el parser de clases no resuelve todos los selectores compuestos ni clases dinámicas, quedan como candidatos de inspección manual, no como prueba definitiva de estilos ausentes.

### 5. Recursos gráficos y empaquetado público

El árbol registra 40 recursos bajo `public/assets/` en cinco grupos: marca, icono de aplicación, editorial, originales y subgrupos. Se identificaron:

- 7 recursos de marca/iconografía;
- 18 imágenes editoriales;
- 7 archivos originales de trabajo;
- 5 imágenes de subgrupos;
- 1 icono SVG de aplicación.

Los recursos de `public/assets/originales/` incluyen variantes con nombres de trabajo y archivos de hasta aproximadamente 550 KB. Como todo lo que permanece bajo `public/` es potencialmente servible por URL, los originales de proceso no deberían publicarse sin una razón de producto explícita.

**Hallazgo ASSET-01 — Recursos originales de trabajo en directorio público.** Se debe revisar si estos siete archivos son necesarios para la experiencia final. Los originales de diseño no deben confundirse con recursos finales. No se eliminaron archivos.

**Hallazgo ASSET-02 — Desacople entre inventario gráfico y página social actual.** El componente `MembersPage` referencia directamente muy pocos recursos de `/assets/`; gran parte de la biblioteca editorial/subgrupos parece pertenecer a la landing anterior o estar sin integrar en esta experiencia. El análisis de referencias directas no detecta referencias construidas dinámicamente o desde CSS, por lo que el inventario de uso requiere rastrear también estilos y HTML.

### 6. PWA y caché

**Manifest:**
- Nombre THE CIRCLE, modo standalone y orientación portrait.
- Un único icono SVG con `sizes: any` y `purpose: any maskable`.
- `start_url` y `scope` en raíz.

**Service worker:**
- Se registra solo en producción.
- Cachea raíz y manifiesto en instalación.
- Usa una caché llamada `the-circle-shell-v1`.
- Intercepta navegación con red primero y fallback a `/`.
- Para JS/CSS/SVG/PNG/fuentes usa caché primero.
- Excluye solicitudes `/api/`.

**Hallazgo PWA-01 — Estrategia cache-first sin versionado de recursos.** El nombre de caché permanece fijo y los recursos estáticos encontrados en caché se sirven antes de consultar la red. El service worker no muestra una estrategia explícita para revalidar o sustituir esos recursos ya almacenados. Esto puede mantener JS/CSS antiguos después de una publicación, provocando una experiencia desfasada o incoherente. Severidad preliminar: alta por riesgo de versiones obsoletas. Requiere prueba en navegador y política de actualización.

**Hallazgo PWA-02 — Iconografía PWA incompleta para compatibilidad amplia.** El manifiesto declara únicamente un SVG con `sizes:any` y propósito `any maskable`; conviene comprobar instalación real en Android/iOS y agregar tamaños raster adecuados si hace falta.

### 7. Panel administrativo heredado

Se inspeccionó `public/community-admin.html`:

- El archivo se sirve como recurso estático si se despliega dentro de `public/`.
- La UI ofrece cargar denuncias y miembros, suspender/reactivar cuentas y ocultar contenido.
- Busca `#message`, pero no existe un elemento con ese ID en el documento.
- No presenta un campo para introducir clave administrativa.
- Permite enviar una clave mediante `ownerLink` en query string.
- El enlace «Volver al centro de administración» apunta a `/admin.html`, cuya existencia no está confirmada en el árbol inspeccionado.

**Hallazgo OPS-ADMIN-01 — Panel heredado con referencias DOM inexistentes y navegación no verificada.** Las operaciones que intentan escribir el resultado en `message.textContent` no tienen un nodo de destino. El panel no ofrece ingreso manual de clave y depende de un enlace de propietario en la URL. No se probó el endpoint administrativo ni se declaró exposición de datos; sí se confirma que la interfaz necesita saneamiento o retiro controlado.

### 8. Documentación y coherencia de gobierno

El `README.md` de esta rama todavía dice que el proyecto usa una única rama de trabajo `main`, mientras que `PRODUCT_ARCHITECTURE.md` define la rama de trabajo `ux/package-01-entry` y una política de auditoría distinta.

**Hallazgo DOC-02 — Documentación contradictoria.** El README puede inducir a nuevos agentes/desarrolladores a operar en la rama equivocada. Se debe corregir cuando se cierre la política de ramas, no mediante cambios improvisados durante la auditoría.

### 9. Registro de hallazgos acumulados

| ID | Hallazgo | Severidad preliminar | Estado |
|---|---|---|---|
| UX-MOB-01 | Cinco destinos móviles con grid de cuatro columnas | Alta | Abierto |
| UX-NAV-02 | Diferencias entre navegación desktop y mobile | Media | Pendiente visual |
| CSS-01 | Hoja CSS monolítica con estilos heredados | Media | Abierto |
| CSS-02 | Bloques responsive repetidos | Media | Pendiente cascada |
| CSS-03 | Tres clases no conciliadas por análisis simple | Baja | Por confirmar |
| ASSET-01 | Originales de diseño bajo directorio público | Media | Abierto |
| ASSET-02 | Biblioteca editorial poco referenciada por MembersPage | Media | Pendiente rastreo completo |
| PWA-01 | Caché estática cache-first sin política clara de revalidación | Alta | Abierto |
| PWA-02 | Un único icono SVG en manifest | Baja/media | Pendiente prueba de instalación |
| OPS-ADMIN-01 | Panel heredado con referencias DOM ausentes y ruta de retorno dudosa | Alta | Abierto |
| DOC-02 | README contradice la rama/política documentada | Media | Abierto |

### 10. Próximo paquete de auditoría

Continuar con la inspección profunda de la lógica de `MembersPage.tsx` y su correspondencia con `api/community.js`:

1. Matriz de cada botón/formulario → handler → acción API → respuesta → estado visual.
2. Revisar carga inicial, estados de error, vacíos, busy y avisos.
3. Revisar perfil, subida de avatar, compresión, persistencia y reemplazo.
4. Revisar composer, carga de medios, publicación, reacciones, comentarios y denuncias.
5. Revisar directorio, perfil público, bloqueo y desbloqueo.
6. Revisar mensajería, historias, partners y eliminación de cuenta.
7. Identificar controles sin acción, rutas inaccesibles, estados sin feedback y errores de UX.
8. Mantener toda la inspección en el mismo commit, sin modificar la aplicación.

**Criterio de cierre:** cada microcomponente debe tener archivo, propósito, estado, handler, dependencia, feedback de éxito/error, riesgo y evidencia. Un componente no se marca como verificado solo por estar presente en el JSX.


---

## Registro 004 — Correspondencia de handlers, API y estados de interacción

- **Fecha:** 25 de diciembre de 2026
- **Rama / commit de referencia:** `ux/package-01-entry` / `bcd0b1b0b638da3aea7255b1e197ac4f99680834`
- **Método:** lectura de funciones y estados de `MembersPage.tsx`, comparación con ramas de acción en `api/community.js` y revisión de condiciones de habilitación de controles.
- **Tipo:** auditoría estática de microinteracciones y contratos frontend/API.
- **Cambios de producto:** ninguno.

### 1. Matriz de interacción

| Microcomponente | Handler frontend | Acción API | Estado / feedback | Resultado de revisión estática |
|---|---|---|---|---|
| Registro | `submitAuth` | `register` | busy, error, notice | Contrato presente; sin alta real |
| Inicio de sesión | `submitAuth` | `login` | busy, error, notice | Contrato presente; sin login real |
| Carga de sesión | efecto inicial | `me` | loading | Si falla, error se descarta y se muestra acceso |
| Carga de comunidad | efecto inicial / `refresh` | `feed`, `members`, `blocked`, `stories`, `inbox` | estados por colección | Un `Promise.all` hace fallar el conjunto si falla una sola consulta |
| Guardar perfil | `saveProfile` | `profile` PATCH | busy, error, notice | Contrato presente |
| Foto de perfil | `selectAvatar`, `saveAvatar` | `avatar` POST y GET | preview, avatarUploading, verificación posterior | Incluye compresión en cliente y comprobación posterior |
| Publicar | `publish` | `post` POST y `feed` GET | busy, error | **Desajuste confirmado para publicaciones solo con imagen** |
| Reaccionar | `react` | `react` POST y `feed` GET | busy, error | Contrato presente |
| Comentar | `comment` | `comment` POST y `feed` GET | busy, error | UI permite activar con un carácter; API exige al menos dos |
| Denunciar | `reportContent` | `report` POST | prompt, busy, notice/error | Usa `window.prompt`, no formulario integrado |
| Bloquear | `blockMember` | `block` POST y refresh | confirm, busy, notice/error | Confirmación nativa; sin flujo de feedback personalizado |
| Desbloquear | `unblockMember` | `unblock` POST y refresh | busy, notice/error | Contrato presente |
| Crear historia | `publishStory` | `story` POST y `stories` GET | busy, notice/error | Admite texto o imagen |
| Enviar mensaje | `sendMessage` | `message` POST y `inbox` GET | busy, notice/error | Envío directo, sin solicitud/aceptación |
| Solicitud partner | `submitPartnerInquiry` | `partner-inquiry` POST | busy, partnerSent, notice/error | Contrato presente |
| Eliminar cuenta | `deleteAccount` | `delete-account` POST | confirm, busy, error | La UI afirma eliminación definitiva; la garantía integral sigue sin probar |
| Cerrar sesión | `logout` | `logout` POST | notice al completar | No tiene captura local de error ni busy específico |

### 2. Hallazgos funcionales confirmados por lectura de código

**UX-FUNC-01 — Publicación solo con imagen queda habilitada pero no se ejecuta.**

- El botón de publicar se habilita cuando existe texto o una imagen.
- El handler `publish` termina inmediatamente si `draft.trim()` está vacío.
- La API sí contempla una publicación que tenga imagen sin texto.
- Resultado: el usuario puede seleccionar una imagen, ver el botón habilitado y pulsarlo, pero no se envía nada ni se muestra error.

Severidad preliminar: alta para la función de publicación. Requiere corrección y prueba en navegador.

**UX-STATE-01 — Fallo parcial de carga inicial puede dejar una comunidad incompleta sin explicación.**

- Tras obtener `me`, el cliente solicita feed, directorio, bloqueos, historias y bandeja con un único `Promise.all`.
- Si falla cualquiera de esas cinco consultas, no se actualizan las colecciones del grupo.
- El `catch` del efecto inicial descarta el error con `.catch(() => {})`.
- El miembro ya puede estar autenticado, pero la interfaz puede quedar vacía o incompleta sin explicar qué falló.

Severidad preliminar: alta. Recomendación: separar errores por módulo, mantener los datos que sí cargaron y mostrar estados de reintento.

**UX-FUNC-02 — Comentario de un carácter puede enviarse desde la UI aunque la API lo rechace.**

- El frontend habilita el botón con cualquier texto no vacío.
- La API exige un mínimo de dos caracteres.
- Resultado: error evitable en una interacción cotidiana.

Severidad preliminar: baja/media.

**UX-ERR-01 — Cerrar sesión no presenta manejo local de errores.**

La función `logout` espera la respuesta de API sin `try/catch`; si la petición falla, no se ejecutan la limpieza de estado ni el mensaje de confirmación, y puede producirse un rechazo no manejado. Severidad preliminar: media.

**UX-REPORT-01 — Denuncia usa un prompt nativo.**

El motivo se solicita con `window.prompt`; no existe una selección guiada de categorías, descripción opcional, explicación de confidencialidad ni estado de cancelación integrado. Esto interrumpe el lenguaje visual y puede resultar incómodo en móvil. Severidad preliminar: media.

### 3. Contratos y validaciones observados

- Las categorías del frontend coinciden con el conjunto permitido por la API en esta versión.
- Las imágenes de publicaciones e historias admiten JPG, PNG y WebP y se limitan a 1,5 MB después de lectura/optimización, según los handlers revisados.
- La foto de perfil acepta originales de hasta 8 MB en cliente, luego intenta optimizar a un máximo cercano a 1,5 MB.
- El backend vuelve a validar MIME y tamaño de las imágenes recibidas.
- La API valida UUID para IDs de miembros, publicaciones y medios en varias operaciones.
- El bloqueo se comprueba al consultar perfiles, feed, medios y al enviar mensajes; se debe validar cada escenario de ambos lados en pruebas reales.
- La mensajería no incorpora una solicitud de contacto ni aceptación del destinatario.
- La carga inicial obtiene también toda la bandeja de mensajes, lo que puede añadir latencia incluso al abrir secciones que no requieren mensajería.

### 4. Riesgos de experiencia y arquitectura derivados

| ID | Hallazgo | Severidad preliminar | Estado |
|---|---|---|---|
| UX-FUNC-01 | Botón permite imagen sin texto, handler no la publica | Alta | Confirmado estáticamente |
| UX-STATE-01 | `Promise.all` y catch silencioso en carga inicial | Alta | Confirmado estáticamente |
| UX-FUNC-02 | Comentario de un carácter habilitado pero rechazado por API | Baja/media | Confirmado estáticamente |
| UX-ERR-01 | Logout sin manejo local de errores | Media | Confirmado estáticamente |
| UX-REPORT-01 | Denuncia basada en prompt del navegador | Media | Confirmado estáticamente |
| UX-MSG-01 | Mensajería directa sin solicitud de contacto | Alta | Confirmado estáticamente |
| PERF-01 | Carga de inbox junto a todas las colecciones en el arranque | Media | Confirmado estáticamente; impacto por medir |

### 5. Próxima auditoría

Continuar en `api/community.js` con una matriz de autorización y persistencia por acción:

1. Identificar exactamente qué rutas requieren sesión y cuáles requieren admin.
2. Revisar límites de lectura/listado, paginación, consistencia y concurrencia.
3. Examinar borrado de cuenta, medios huérfanos y retención de historias.
4. Comprobar el control de acceso a imágenes privadas y relaciones bloqueador/bloqueado.
5. Revisar autenticación, expiración de sesión, cookies, rate limiting y mensajes de error.
6. Comparar la API de la rama activa con `fix/storage-guardrails` sin integrar cambios.
7. Registrar pruebas necesarias y no declarar seguridad funcional sin ejecución controlada.

**Criterio de cierre:** cada acción debe quedar asociada a método HTTP, requisito de autenticación, validación, dato leído/escrito, límite de tamaño/cantidad, respuesta y caso de prueba.


---

## Registro 005 — Auditoría de persistencia, eliminación y rama de guardrails

- **Fecha:** 25 de diciembre de 2026
- **Ramas comparadas:** `ux/package-01-entry`, `main`, `fix/storage-guardrails`
- **Archivos:** `api/community.js` en las tres ramas.
- **Método:** comparación de hashes, inventario de acciones y lectura de helpers y puntos de llamada.
- **Tipo:** persistencia / almacenamiento / privacidad / autorización estática.
- **Cambios:** ninguno.

### 1. Diferencias funcionales entre ramas

| Acción / capacidad | `main` | `ux/package-01-entry` | `fix/storage-guardrails` |
|---|---|---|---|
| Registro/login | Sí | Sí | Sí |
| Perfil público | No identificado en main | Sí | No identificado en esta rama |
| Directorio | Sí | Sí | Sí |
| Feed e interacciones | Sí | Sí | Sí |
| Mensajes | Sí | Sí | Sí |
| Historias | Sí | Sí | Sí |
| Control de almacenamiento 700 MB | No | No | Sí |
| Listado paginado de Blob | No | No | Sí |
| Limpieza de historias vencidas | No | No | Sí |

La rama de guardrails no es un simple cambio visual: incorpora helpers de paginación, límite de almacenamiento y limpieza. No contiene la acción `member-profile` que sí aparece en `ux/package-01-entry`; por tanto, fusionarla sin reconciliar diferencias podría eliminar una capacidad del perfil público.

### 2. Hallazgo STO-02 — Guardrails de almacenamiento no integrados

En `fix/storage-guardrails` existen:

- `MAX_COMMUNITY_STORAGE_BYTES = 700 MB`;
- `listAll(prefix)` con cursor para recorrer páginas de Blob;
- `hasStorageCapacity(incomingBytes)`;
- `cleanupExpiredStories()`, invocado desde la consulta de historias.

Los tres puntos de carga de imágenes (avatar, historia y publicación) consultan capacidad antes de escribir. Esta lógica no existe en `main` ni en `ux/package-01-entry`.

### 3. Limitaciones de la implementación de guardrails

**STO-03 — Medición completa por cada carga.** `hasStorageCapacity` lista todos los objetos bajo `community/` y suma sus tamaños en cada carga de imagen. A medida que crezcan los objetos, el coste y la latencia de cada subida crecerán también. Severidad preliminar: media/alta.

**STO-04 — Comprobación no atómica.** Dos cargas concurrentes pueden medir el mismo espacio disponible y ambas superar la comprobación antes de escribir. El límite de 700 MB es preventivo, pero no constituye una cuota transaccional. Severidad preliminar: alta.

**STO-05 — Reemplazo de avatar contabiliza el avatar anterior.** La capacidad se calcula antes de reemplazar/eliminar el avatar previo; puede rechazar una nueva foto aunque el resultado final, después de retirar la anterior, cupiera dentro del límite. Severidad preliminar: media.

**STO-06 — Limpieza acoplada a lectura de historias.** La limpieza de historias vencidas se ejecuta al consultar `stories`, no mediante una tarea programada independiente. Si nadie consulta historias, los registros y medios vencidos pueden permanecer almacenados. Severidad preliminar: media.

**STO-07 — No resuelve la concurrencia ni la limpieza de huérfanos.** La rama añade un límite de capacidad y limpieza de historias, pero no demuestra una reserva atómica de cuota ni un recolector general de medios huérfanos.

### 4. Hallazgo DAT-03 — Eliminación de cuenta no garantiza borrado completo

La acción `delete-account` recorre colecciones con límites fijos (posts, historias, mensajes, comentarios, reacciones, denuncias y medios) sin paginación. Después intenta borrar los objetos relacionados, pero captura y descarta los errores individuales de eliminación y finalmente devuelve `deleted: true`.

Consecuencias:

- Los objetos por encima de los límites consultados pueden quedar sin procesar.
- Un fallo individual de Blob puede dejar información residual sin reflejarse en la respuesta.
- No existe una verificación posterior que vuelva a listar y confirme la ausencia de los datos asociados.
- El frontend comunica que los datos fueron eliminados, aunque el backend solo confirma que terminó el flujo.

Severidad preliminar: crítica para privacidad y confianza. Estado: confirmado estáticamente; no se ha ejecutado una eliminación de cuenta real ni se debe hacer sobre datos existentes.

### 5. Hallazgo DAT-04 — Riesgo de objetos huérfanos en publicaciones e historias

En los flujos de creación de post e historia, la imagen se escribe primero como objeto de medios y después se escribe el registro JSON. Si la escritura del registro falla después de guardar el medio, no se observa una compensación que elimine ese objeto recién creado. Puede quedar un medio sin referencia.

Severidad preliminar: media. Confirmado por orden de operaciones estático; frecuencia real desconocida.

### 6. Autorización y sesión — estado de inspección

- Las acciones administrativas `reports`, `admin-members`, `member-status` y `moderate` comprueban `admin(req)`.
- El resto de acciones sociales se ejecuta después de resolver `memberFor(req)`; se debe completar el mapa de métodos/acciones y probar cada una con sesión ausente, válida y suspendida.
- La cookie de sesión se declara HttpOnly, Secure, SameSite=Lax y con expiración de 30 días.
- La sesión usa firma HMAC y las credenciales usan scrypt con sal individual.
- Los datos JSON se cifran con AES-256-GCM mediante `THE_CIRCLE_DATA_KEY`.
- No se identificó rate limiting en el código inspeccionado hasta este punto. Debe verificarse en infraestructura externa antes de declarar que no existe en todo el perímetro.
- No se ha completado una prueba de expiración, rotación de secretos, revocación, sesión suspendida ni protección CSRF.

### 7. Acciones API identificadas en la rama UX

`register`, `login`, `logout`, `me`, `profile`, `avatar`, `member-profile`, `members`, `feed`, `react`, `comment`, `report`, `block`, `unblock`, `blocked`, `stories`, `story`, `media`, `inbox`, `message`, `post`, `partner-inquiry`, `delete-account`, además de operaciones administrativas.

### 8. Próximo paquete de auditoría

1. Completar matriz por endpoint: sesión requerida, rol, método, validaciones, lecturas/escrituras y errores.
2. Revisar límites de listado y paginación en feed, directorio, mensajes, comentarios, reacciones y denuncias.
3. Verificar consistencia de las relaciones entre posts, comentarios, reacciones y medios.
4. Comparar los cambios de guardrails con la rama UX sin perder `member-profile`.
5. Revisar scripts, dependencias, ausencia/presencia de pruebas y validaciones de build/lint.
6. No ejecutar operaciones destructivas sobre los datos de prueba.

**Criterio de cierre:** una operación de eliminación solo se considera verificada cuando se comprueba que todos los objetos relacionados han desaparecido y la respuesta no oculta errores parciales.


---

## Registro 006 — Configuración de build, dependencias y automatización de calidad

- **Fecha:** 25 de diciembre de 2026
- **Rama / commit de referencia del código:** `ux/package-01-entry` / `bcd0b1b0b638da3aea7255b1e197ac4f99680834`
- **Archivos:** `package.json`, `vite.config.ts`, `tsconfig*.json`, `.gitignore` y árbol completo del repositorio.
- **Método:** inspección estática de scripts, configuración TypeScript/Vite y presencia de archivos de automatización.
- **Cambios de producto:** ninguno.

### 1. Scripts disponibles

| Script | Comando | Evaluación |
|---|---|---|
| `dev` | `vite` | Servidor de desarrollo |
| `build` | `tsc -b && vite build` | Compila tipos antes de empaquetar |
| `lint` | `oxlint` | Linter disponible |
| `preview` | `vite preview` | Vista local del build |
| `test` | No definido | No hay comando de pruebas |

No se identificó un script de test, framework de pruebas ni carpeta de tests en el árbol auditado. Tampoco se encontraron workflows de GitHub Actions en el inventario de esta rama.

**QA-02 — Ausencia de pruebas automatizadas identificables.** No hay evidencia en el árbol de pruebas unitarias, de integración, API o end-to-end. La verificación depende principalmente del build y pruebas manuales no registradas. Severidad preliminar: alta para un producto con autenticación, mensajería, contenido y privacidad.

### 2. TypeScript

La configuración de la aplicación activa:

- `noEmit`;
- `noUnusedLocals`;
- `noUnusedParameters`;
- `noFallthroughCasesInSwitch`;
- `strict` no aparece explícitamente en el archivo revisado;
- `skipLibCheck` está habilitado.

El build usa `tsc -b` antes de Vite. Esto explica por qué errores de tipos o variables sin uso detienen el despliegue antes de generar el paquete.

**QA-03 — Calidad de tipos parcialmente estricta.** Se aplican controles útiles de código no utilizado, pero no se declara `strict: true` en `tsconfig.app.json`. No se recomienda cambiarlo durante la auditoría: primero se debe medir el impacto y decidirlo como paquete de calidad independiente.

### 3. Dependencias

Dependencias directas declaradas incluyen React 19, React DOM, React Router, Framer Motion, Lenis, Lucide React, Swiper y Vercel Blob.

En el código fuente inspeccionado:

- React, React Router, Framer Motion, Lenis y Lucide tienen referencias directas.
- No se identificó importación de Swiper en los siete archivos de `src/` de esta rama.
- Framer Motion se usa en la envoltura `MotionConfig`; no se identificó uso de componentes animados en la página principal auditada.

**DEP-01 — Dependencias potencialmente heredadas.** Swiper y parte de la infraestructura de animación pueden ser restos de la landing anterior. No se deben eliminar hasta confirmar que no existan imports dinámicos, estilos o módulos omitidos fuera del árbol revisado.

### 4. Vite y despliegue

- `vite.config.ts` define `base` a partir de `VITE_BASE_PATH` o `/`.
- `vercel.json` reescribe rutas a `/index.html`.
- No se observan aliases, plugins adicionales, separación de chunks ni configuración explícita de análisis de bundle.
- El frontend usa rutas SPA y una función serverless bajo `api/`.

### 5. Repositorio y automatización

En el árbol revisado no aparecen:

- `.github/workflows/`;
- carpeta `tests/` o `e2e/`;
- archivos de configuración de Playwright, Cypress, Vitest o Jest;
- un pipeline declarado para build/lint antes de aceptar cambios.

Esto no excluye controles externos configurados en GitHub o Vercel, pero no hay evidencia de ellos en los archivos versionados inspeccionados.

### 6. Riesgos registrados

| ID | Hallazgo | Severidad preliminar | Estado |
|---|---|---|---|
| QA-02 | Sin pruebas automatizadas identificables | Alta | Confirmado en árbol |
| QA-03 | TypeScript no declara strict global | Media | Confirmado en configuración |
| DEP-01 | Swiper potencialmente no usado en el frontend actual | Baja | Pendiente de confirmar |
| OPS-CI-01 | Sin workflow CI versionado | Media/alta | Confirmado en árbol |

### 7. Próximo paquete

La siguiente fase será completar la matriz de autorización por endpoint y revisar consistencia de datos y operaciones administrativas, seguida por un plan de pruebas de navegador. No ejecutar build, lint ni tests en un entorno local inexistente; registrar como no ejecutados hasta disponer de un checkout reproducible o una herramienta de ejecución asociada al repositorio.

**Criterio de cierre:** cada commit candidato debe pasar build y lint, y los flujos críticos deben contar con pruebas reproducibles antes de considerar el paquete listo para Preview.


---

## Registro 007 — Autorización, privacidad y consistencia de datos en API

- **Fecha:** 25 de diciembre de 2026
- **Rama:** `ux/package-01-entry`
- **Commit de código examinado:** `bcd0b1b0b638da3aea7255b1e197ac4f99680834` (la rama contiene después commits documentales; el archivo API inspeccionado corresponde al árbol vigente).
- **Archivo principal:** `api/community.js`
- **Archivos relacionados:** `public/community-admin.html`, `vercel.json`
- **Método:** lectura estática de los 588 renglones del handler y del panel administrativo. Sin llamadas de escritura, sin ejecución de acciones y sin cambios en datos.
- **Cambios de producto o backend:** ninguno.

### 1. Autenticación y control de acceso

El handler aplica una sesión firmada con HMAC, cookie `HttpOnly; Secure; SameSite=Lax`, vencimiento de 30 días y consulta del estado activo del miembro en almacenamiento. La contraseña se deriva con scrypt y sal aleatoria. Son controles positivos presentes en el código, pero no equivalen por sí solos a una auditoría de despliegue ni a una prueba de seguridad en ejecución.

| ID | Hallazgo | Severidad preliminar | Evidencia / alcance |
|---|---|---|---|
| AUTH-02 | No se identifica rate limiting en el handler para registro ni inicio de sesión. | Alta | No hay contador, ventana, bloqueo progresivo ni integración visible en `api/community.js`. No se inspeccionó una posible protección externa de Vercel/WAF; por tanto, no se afirma que el perímetro completo carezca de ella. |
| AGE-01 | La barrera +18 es una declaración del usuario, no una verificación de edad. | Alta para una comunidad adulta | Registro exige `adultConfirmed === true`; no se observa verificación documental, proveedor de age assurance ni validación externa. |
| AUTH-03 | No se identifican flujos de verificación de correo, recuperación de contraseña ni cambio de contraseña. | Media/alta | El handler contiene registro, login y logout; no aparecen acciones para verificar email, restablecer o cambiar credenciales. No se encontró integración de correo transaccional en el handler inspeccionado. |
| AUTH-04 | Las sesiones son stateless y tienen vigencia de 30 días. | Media | El token contiene `sub` y `exp`; no se observa registro de sesiones activas ni revocación individual. La suspensión sí bloquea el acceso porque `memberFor` exige estado `active`. |

### 2. Registro y consistencia de cuentas

**REG-02 — Registro parcialmente fallido puede dejar un miembro huérfano. Severidad alta.**

La operación reserva primero el índice de email y luego escribe el registro del miembro y las credenciales. Si cualquiera de las dos escrituras falla, el `catch` elimina únicamente la reserva del email. Si el registro del miembro ya se escribió y falla la escritura de credenciales, queda un miembro con estado `active`, sin credenciales y sin índice de email. Ese registro puede aparecer en el directorio y consumir una plaza del límite de 500.

No se ejecutó una simulación de fallo; el riesgo se deduce directamente del orden de escrituras y del alcance de la compensación.

### 3. Privacidad y relaciones sociales

**MSG-02 — La bandeja no aplica el bloqueo recíproco que sí aplican otras vistas. Severidad media.**

- `message` impide enviar si el remitente bloqueó al destinatario o si el destinatario bloqueó al remitente.
- `feed`, `members`, `stories`, `member-profile`, `avatar` y `media` consideran, con sus respectivas reglas, los bloqueos de ambos lados.
- `inbox` filtra conversaciones únicamente con `member.blockedMemberIds` del usuario actual; no excluye conversaciones cuyo otro participante haya bloqueado al usuario actual.

Consecuencia: una persona puede seguir viendo en su bandeja un hilo de alguien que la bloqueó, aunque ya no pueda enviarle mensajes. No se trata de acceso a mensajes ajenos: la consulta sigue limitando la lectura a mensajes donde el usuario actual es remitente o destinatario.

### 4. Archivos y almacenamiento

| ID | Hallazgo | Severidad preliminar | Evidencia |
|---|---|---|---|
| STO-08 | Cambiar el formato de avatar puede dejar el avatar anterior huérfano. | Media | El path incluye extensión derivada del MIME. Al pasar, por ejemplo, de JPG a PNG, se escribe otro path y el perfil apunta al nuevo; no se elimina el anterior. El borrado de cuenta elimina solo el path de avatar que figura en el perfil. |
| STO-09 | Una publicación con imagen y categoría inválida puede dejar un objeto multimedia huérfano. | Media | La imagen se almacena antes de validar `CATEGORIES.has(category)`. Si la categoría no es válida, la API devuelve 400 después de guardar el archivo, sin eliminarlo. |
| DAT-04 (refuerzo) | La escritura de medios y la escritura del registro de contenido no forman una transacción. | Alta | En publicaciones, historias y avatares, el objeto se guarda antes de completar el registro asociado. Un fallo posterior puede dejar archivos sin referencia. Este punto amplía el riesgo ya documentado en Registro 005. |

### 5. Panel administrativo

| ID | Hallazgo | Severidad preliminar | Evidencia |
|---|---|---|---|
| ADMIN-02 | La consulta de colaboraciones administrativas exige también una sesión activa de miembro. | Media | `admin-partner-inquiries` está después de `memberFor(req)`, a diferencia de las demás acciones administrativas situadas antes. Por tanto, una clave administrativa válida sin sesión de miembro no basta para esa operación. |
| ADMIN-03 | El panel no permite introducir la clave administrativa normal. | Media | `public/community-admin.html` define `key.value = ''`, pero no existe un input de clave en el HTML. Sin parámetro `owner`, las cabeceras administrativas se envían con valor vacío. |
| ADMIN-04 | El enlace de propietario transporta el secreto en el query string. | Alta | El panel lee `owner` desde `location.search`, lo conserva en el enlace de retorno y lo convierte en cabecera `x-owner-link`. El secreto queda expuesto en la URL visible y puede persistir en historial, capturas o registros que conserven URLs. |
| OPS-ADMIN-02 | El panel referencia un nodo `#message` inexistente. | Media | `document.querySelector('#message')` devuelve `null`, pero los manejadores intentan asignar `message.textContent` al actualizar estado o mostrar errores. El flujo de feedback puede lanzar una excepción. |

La ruta de retorno `/admin.html` tampoco aparece como archivo en el inventario del árbol; el archivo presente es `public/community-admin.html`. La navegación de retorno no está respaldada por un recurso versionado con ese nombre.

### 6. Límites y rendimiento observados en el handler

- El inicio de sesión calcula scrypt de forma síncrona mediante `scryptSync`. Sin limitación de intentos visible en el handler, solicitudes repetidas pueden consumir capacidad de CPU de la función.
- El feed obtiene hasta 100 publicaciones, hasta 100 comentarios por publicación y hasta 500 miembros; no hay paginación de cursor expuesta al cliente.
- La bandeja consulta hasta 1.000 mensajes y después agrupa en memoria; muestra como máximo los últimos 50 por hilo, pero la lectura inicial no está paginada.
- Directorio y feed vuelven a leer el conjunto de miembros para filtrar cuentas y bloqueos. Con 500 miembros y actividad creciente, el coste de lecturas y descifrado aumenta.
- El handler tiene un límite de 500 miembros, pero el chequeo de capacidad y la reserva no son una operación atómica; el riesgo de carrera ya está registrado en Registro 005.

### 7. Corrección del criterio sobre denuncias

La inspección adicional no aporta evidencia suficiente para declarar que la ruta `report` permita falsear la relación comentario/post: la ruta del comentario se construye usando `parentId` y se comprueba que exista allí. No se registra una vulnerabilidad confirmada sobre ese punto en este paquete.

### 8. Conclusión del paquete

La capa actual contiene controles básicos de sesión, cifrado y separación de contenido, pero no está lista para abrirse a usuarios externos sin resolver primero los riesgos de abuso de autenticación, assurance de edad, integridad de registro, exposición del secreto administrativo, coherencia de bloqueo y limpieza de archivos huérfanos.

**No se realizaron pruebas destructivas ni se modificaron cuentas, publicaciones, mensajes, archivos persistentes, configuración, código de aplicación o despliegues.** Las conclusiones son estáticas; las protecciones externas de infraestructura y el comportamiento real en ejecución siguen fuera de esta comprobación.


---

## Registro 008 — Matriz de aceptación para pruebas de navegador del frontend

- **Fecha:** 25 de diciembre de 2026
- **Rama de referencia:** `ux/package-01-entry`
- **Archivo principal:** `src/pages/MembersPage.tsx`
- **Base técnica:** Registro 003 (inventario frontend), Registro 004 (handlers UI/API), Registro 007 (autorización y consistencia API).
- **Método:** diseño de casos a partir de handlers, formularios, rutas y respuestas API. No se ejecutó navegador ni se modificaron datos.
- **Estado general:** matriz preparada; todos los casos quedan **NO EJECUTADOS** hasta disponer de una sesión de navegador sobre el Preview correcto.

### 1. Entorno y reglas de ejecución

- URL de referencia: Preview de la rama UX, sujeto a confirmar que el despliegue corresponde al commit candidato actual y que permite acceso al navegador de pruebas.
- Resoluciones mínimas: 360 × 800, 390 × 844, 768 × 1024, 1024 × 768 y 1440 × 900.
- Navegadores/dispositivos: Chrome Android, Safari iOS si está disponible, Chrome/Edge escritorio.
- Usar únicamente cuentas de prueba controladas por el propietario. No invitar usuarios externos.
- No ejecutar eliminación de cuenta ni acciones de borrado masivo durante la aceptación visual. El borrado se valida primero mediante revisión estática y, cuando exista entorno desechable, con cuenta creada exclusivamente para esa prueba.
- Registrar para cada caso: URL, resolución, cuenta de prueba, pasos, resultado esperado, resultado real, captura y consola/red cuando sea posible.

### 2. Casos de prueba

| ID | Flujo | Pasos y resultado esperado | Prioridad / estado |
|---|---|---|---|
| NAV-01 | Entrada sin sesión | Abrir `/` y `/miembros`. Debe aparecer acceso/registro y no una pantalla vacía; la navegación debe conducir a una ruta coherente. | P0 · No ejecutado |
| AUTH-01 | Registro sin confirmar +18 | Dejar el checkbox desmarcado e intentar enviar. El formulario debe impedir el envío y explicar la razón. | P0 · No ejecutado |
| AUTH-02 | Registro válido | Completar alias, email, contraseña de 10+ caracteres y confirmación +18. Debe crear sesión y abrir la comunidad sin recargar a una pantalla incoherente. | P0 · No ejecutado |
| AUTH-03 | Email duplicado / datos inválidos | Repetir un correo existente y probar contraseña corta/alias corto. Debe mostrarse el error de API sin perder los datos útiles del formulario. | P0 · No ejecutado |
| AUTH-04 | Inicio de sesión | Cambiar a login y acceder con cuenta de prueba. Debe autenticar sin exigir una confirmación +18 repetida si la política decide que no es necesaria en login. El código actual sí la exige en el handler de interfaz. | P0 · No ejecutado; discrepancia UX registrada |
| AUTH-05 | Sesión persistente | Recargar y abrir una ruta interna directamente. La sesión válida debe mantenerse; una sesión inválida debe volver al acceso con mensaje comprensible. | P0 · No ejecutado |
| AUTH-06 | Cierre de sesión | Cerrar sesión y volver atrás/recargar. No debe quedar contenido privado accesible ni una excepción sin tratar si falla la API. | P0 · No ejecutado |
| NAV-02 | Navegación escritorio | Recorrer Comunidad, Explorar, Aprender, Conectar, Mensajes y Perfil. Todas las áreas deben ser accesibles y marcar correctamente la sección activa. | P1 · No ejecutado |
| NAV-03 | Navegación móvil | Repetir recorrido con ancho 360–390 px. Los cinco botones inferiores deben permanecer en una sola barra usable, sin salto de fila, solapamiento ni ocultar contenido. CSS actual declara cuatro columnas para cinco botones; riesgo previamente identificado. | P0 · No ejecutado |
| FEED-01 | Carga inicial | Entrar con sesión y comprobar feed, directorio, bloqueados, historias y bandeja. Un fallo de un servicio no debe dejar toda la experiencia vacía sin explicación. | P0 · No ejecutado |
| FEED-02 | Publicación de texto | Publicar texto de 2 a 2.400 caracteres con categoría válida. Debe aparecer una sola vez, conservar categoría y autor, y actualizar el feed. | P0 · No ejecutado |
| FEED-03 | Publicación solo con imagen | Adjuntar imagen sin texto y publicar. El frontend debe permitirlo si el producto admite publicaciones visuales. El handler actual retorna cuando el texto está vacío, aunque el botón se habilita por la imagen. | P0 · Defecto estático confirmado; prueba no ejecutada |
| FEED-04 | Imagen inválida / pesada | Probar tipo no admitido y archivo superior a 1,5 MB. Debe rechazarse antes de subir y sin dejar archivo huérfano. | P1 · No ejecutado |
| FEED-05 | Reacción | Pulsar corazón dos veces. El estado y contador deben alternar una vez por acción y mantenerse tras recargar. | P1 · No ejecutado |
| FEED-06 | Comentarios | Probar 1, 2 y 600 caracteres. El mínimo de interfaz debe coincidir con el mínimo API; hoy la interfaz permite un carácter, pero la API exige dos. | P1 · Discrepancia estática confirmada |
| FEED-07 | Denuncia | Abrir denuncia, cancelar, enviar motivo corto y enviar motivo válido. Debe existir una interfaz integrada y accesible; actualmente se usa `window.prompt`. | P1 · No ejecutado |
| STORY-01 | Historias | Publicar texto e imagen, comprobar aparición y caducidad de 24 horas. No debe mostrarse una historia vencida ni fallar la carga de su imagen. | P1 · No ejecutado |
| PROFILE-01 | Perfil y privacidad | Guardar alias, bio, ciudad e intereses. Deseos y límites deben permanecer ocultos cuando sus toggles estén desactivados y solo mostrarse al activarlos. | P0 · No ejecutado |
| PROFILE-02 | Avatar | Probar JPG, PNG, WebP, imagen original >8 MB y compresión final. Debe confirmar persistencia tras recarga y re-login; cambiar MIME debe reemplazar la imagen anterior sin residuos. | P0 · No ejecutado |
| SOCIAL-01 | Directorio y perfil público | Abrir perfil de otra cuenta, comprobar campos visibles, foto, navegación de regreso y mensaje. No deben aparecer datos privados. | P0 · No ejecutado |
| SOCIAL-02 | Bloquear / desbloquear | Bloquear una cuenta de prueba desde perfil/directorio. Deben desaparecer perfiles, publicaciones, comentarios, fotos e hilos según la política; desbloquear debe restaurar visibilidad sin duplicados. | P0 · No ejecutado |
| MSG-01 | Mensajería | Enviar texto a otro miembro de prueba y comprobar hilo en ambas cuentas. Bloqueo en cualquiera de los sentidos debe ocultar o restringir la conversación según la política de producto. | P0 · No ejecutado |
| PARTNER-01 | Colaboraciones | Completar formulario con mensaje de menos de 20 caracteres y luego válido. Debe anticipar el mínimo en interfaz y confirmar el envío solo tras respuesta satisfactoria. | P2 · No ejecutado |
| PWA-01 | Instalación y caché | Instalar en Android y comprobar icono, nombre, orientación, apertura standalone y actualización después de desplegar nueva versión. | P1 · No ejecutado |
| A11Y-01 | Accesibilidad básica | Navegar con teclado, comprobar foco visible, etiquetas, contraste, textos alternativos, mensajes de error y estados de carga. | P1 · No ejecutado |
| DELETION-01 | Eliminar cuenta | No ejecutar en Preview con cuentas compartidas de prueba. Preparar una cuenta desechable y verificar en almacenamiento la desaparición de todos los objetos relacionados y la invalidez de sesiones. | P0 · Bloqueado por seguridad de datos |

### 3. Defectos estáticos que ya deben corregirse antes de declarar aceptación

| ID | Defecto | Criterio de corrección |
|---|---|---|
| UX-FUNC-01 | Publicar solo imagen no ejecuta el handler si el texto está vacío. | Admitir imagen sola o deshabilitarla de forma coherente con la API y el diseño elegido. |
| UX-FUNC-02 | La interfaz acepta comentario de un carácter; API exige dos. | Unificar validación y feedback en ambos lados. |
| UX-STATE-01 | Una sola promesa fallida en el grupo inicial puede ocultar todas las cargas secundarias. | Mostrar estado parcial/error por módulo y permitir reintentar. |
| UX-ERR-01 | Logout no captura errores. | Gestionar fallo sin excepción no controlada ni estado de sesión engañoso. |
| UX-REPORT-01 | Denuncia depende de `window.prompt`. | Formulario/modal integrado con categorías y cancelación accesible. |
| UX-MOB-01 | Cinco controles móviles declarados en cuatro columnas. | Rehacer barra inferior para cinco destinos y probar anchos estrechos. |
| PWA-01 | Cache-first de estáticos con nombre de caché fijo. | Versionar caché y asegurar invalidación/actualización tras despliegue. |
| AUTH-UI-01 | El checkbox +18 bloquea también el login. | Decidir y aplicar una regla explícita; no confundir confirmación de edad de registro con requisito de cada inicio de sesión. |
| ADMIN-UI-01 | Panel administrativo tiene un nodo de feedback inexistente y clave normal sin campo. | No usar el panel actual hasta reparar el contrato de autenticación y el feedback. |

### 4. Criterio de aceptación del paquete frontend

El paquete no se declara aceptado por compilar ni por mostrar las rutas. Debe cumplir:

1. Todos los casos P0 ejecutados y aprobados, salvo DELETION-01, que requiere entorno desechable.
2. Cero errores no controlados en consola durante los recorridos principales.
3. Cero fallos de red inesperados en registro, login, carga de comunidad, perfil, publicación, mensajería y privacidad.
4. Navegación móvil estable en 360–390 px y sin controles ocultos.
5. La política de privacidad y bloqueo coincide entre perfil, directorio, feed, medios y mensajes.
6. Las capturas demuestran el estado real de cada recorrido; no sustituir evidencia visual por revisión de código.

**Resultado de este registro:** matriz documentada y priorizada. No se certifica ninguna prueba de navegador como ejecutada. La siguiente ejecución válida es recorrer el Preview con navegador y registrar resultados reales, no volver a inferirlos del código.


---

## Registro 009 — Verificación de despliegues y acceso al entorno de aceptación

- **Fecha:** 25 de diciembre de 2026
- **Proyecto Vercel:** `the-circle-community` (`prj_BoNd9NWNifFZ9nkI73bQJ2JqgXVj`)
- **Rama candidata:** `ux/package-01-entry`
- **Método:** consulta de despliegues por rama/entorno, detalle del proyecto y del despliegue; intento de apertura del Preview mediante navegador web.
- **Tipo:** operación / despliegue / preparación de pruebas.
- **Cambios:** ninguno en aplicación, configuración, ramas, datos o despliegues.

### 1. Estado de la última referencia UX

El despliegue más reciente asociado a la rama UX y al commit documental `33e1d29561fff1081bb1ab80b37fc4e18c962483` aparece como:

- ID: `dpl_4D84fBY4p1KWTrPptgyyTrkLs6bd`
- URL: https://the-circle-community-63rnte5nh.vercel.app
- Estado: `CANCELED`
- Motivo reportado: el comando **Ignored Build Step** devolvió código 0 y Vercel canceló/omitió el build.

**Interpretación:** no es un build fallido; el paso de ignorado impidió que se ejecutara una nueva compilación. Por tanto, este commit no tiene un Preview nuevo certificado como `READY`.

### 2. Último Preview UX disponible en READY

La consulta del historial encontró dos Preview `READY`. El más reciente corresponde a:

- ID: `dpl_4as3Ch4z6QT1cpP5dW4UzcmtWDXr`
- URL: https://the-circle-community-2htmc5ydi.vercel.app
- Rama: `ux/package-01-entry`
- Commit: `bcd0b1b0b638da3aea7255b1e197ac4f99680834`
- Mensaje: `Style accessible editorial first-entry experience across mobile and desktop`
- Estado: `READY`.

Este despliegue es una referencia anterior. No contiene necesariamente los cambios documentales posteriores ni puede considerarse representación del HEAD actual de la rama.

### 3. Protección de acceso

La configuración del proyecto consultada informa:

- Protección por contraseña: deshabilitada.
- Protección SSO: habilitada para el entorno `preview`.
- Protección por IP confiable: deshabilitada.

El intento de abrir el Preview mediante el navegador web no pudo recuperar el contenido del sitio. La protección SSO de Preview constituye una barrera de acceso compatible con ese resultado; no se completó un recorrido de usuario ni se inspeccionó el DOM renderizado.

### 4. Producción y dominios

El historial incluye un despliegue de producción `READY` asociado a `main`:

- ID: `dpl_H6odZjH3ParQ1xhQknFsDhB2HibY`
- URL de despliegue: https://the-circle-community-chjg1fpxv.vercel.app
- Commit: `0450ace74c58d1a15f27ce8f684ff607275ae474`
- Mensaje: `Correct partner inquiry email validation`.

El proyecto lista el dominio `the-circle-community.vercel.app`, pero el detalle consultado también informa `live: false` y el último despliegue del proyecto está `CANCELED`. No se certifica desde esta consulta que el dominio de producción esté sirviendo ese despliegue ni que sea la versión que el propietario ve al navegar.

### 5. Resultado de preparación de aceptación

| Comprobación | Resultado |
|---|---|
| Identificar último despliegue de la rama UX | Hecho |
| Identificar último Preview UX READY | Hecho |
| Distinguir cancelación por Ignored Build Step de fallo de build | Hecho |
| Confirmar protección SSO de Preview | Hecho |
| Abrir el Preview y recuperar interfaz | No conseguido |
| Ejecutar pruebas de registro/login/feed/perfil/mensajes | No ejecutadas |
| Confirmar versión servida por dominio de producción | No certificado |

**Conclusión:** el bloqueo inmediato para ejecutar la matriz del Registro 008 no es una falta de casos de prueba, sino la ausencia de acceso verificable al Preview correspondiente al estado actual de la rama. El Preview `READY` disponible es anterior y está protegido por SSO. No se debe declarar aceptado el frontend ni registrar pruebas como aprobadas.

**Acción requerida para una siguiente ejecución válida:** disponer de un Preview del commit UX que se desea aceptar y habilitar un mecanismo de acceso de revisión apropiado para el navegador de pruebas. No se cambió la protección SSO ni se forzó un despliegue en esta auditoría.


---

## Registro 010 — Cambio de método y avance de reconstrucción por paquetes

- **Fecha:** 25 de diciembre de 2026
- **Rama:** `ux/package-01-entry`
- **Tipo:** registro de ingeniería y trazabilidad; no constituye una auditoría general.
- **Alcance:** documentar el cambio de metodología solicitado y el trabajo implementado después de los registros anteriores.

### 1. Decisión metodológica vigente

Se deja de utilizar la matriz de auditoría como mecanismo principal de avance. Los componentes conocidos como defectuosos se reconstruyen desde sus responsabilidades y contratos, agrupados en paquetes funcionales. No se repiten pruebas diagnósticas sobre el mismo defecto antes de reemplazarlo.

Se mantienen estas restricciones:
- No fusionar a `main` ni modificar producción sin autorización expresa.
- No crear ramas adicionales por paquete.
- No eliminar, migrar ni reinicializar datos o cuentas de prueba.
- No declarar validación de navegador, compilación o despliegue si no se ejecutó.
- El control de calidad al cierre de cada paquete se limita a verificar el contrato de la nueva implementación.

### 2. Paquete 01 — Acceso y contenedor comunitario

- **Rama:** `ux/package-01-entry`
- **Implementación:** cliente HTTP compartido, tipos base, acceso/registro, composición raíz, contenedor comunitario responsive y feed conectado para texto, reacciones y comentarios.
- **Archivos principales:** `src/app/api.ts`, `src/app/types.ts`, `src/app/AccessScreen.tsx`, `src/app/CommunityShell.tsx`, `src/app/rebuild.css`, `src/App.tsx`, `src/main.tsx`.
- **Commit de documentación de arquitectura:** `5b2aef5fc997808b35f79184c915a69853178f3d`.
- **Estado:** implementación incorporada a la rama de trabajo; sin build ni recorrido de navegador certificado.

### 3. Paquete 02 — Perfil, avatar y privacidad

- **Rama:** `ux/package-01-entry`
- **Commit de cierre documental:** `57ce49a0ba0812c55859a6db31c406088189d085`.
- **Implementación:** editor de alias, ciudad, biografía e intereses; campos de intereses personales y límites con visibilidad controlada por separado; carga de avatar JPG/PNG/WebP, conversión en navegador a WebP y límite de 1,5 MB.
- **Contratos backend reutilizados:** `me` (GET), `profile` (PATCH), `avatar` (POST/GET). Se contrastaron con `api/community.js`; no se modificó el almacenamiento.
- **Archivos:** nuevo `src/features/profile/ProfilePage.tsx`; modificados `src/app/CommunityShell.tsx`, `src/app/types.ts`, `src/app/rebuild.css`.
- **Estado:** implementación escrita e integrada en la rama; no se ejecutó build ni prueba real en navegador. No existe despliegue nuevo certificado para este commit.

### 4. Paquete 03 — Publicaciones y medios

- **Estado al abrir el registro:** siguiente paquete de reconstrucción.
- **Contrato backend observado:** `post` (POST) acepta texto y/o imagen; formatos JPG/PNG/WebP; imagen máxima 1,5 MB; la imagen se guarda en almacenamiento privado y se vincula mediante `mediaId). `feed` (GET) devuelve las publicaciones con `mediaId`; `media` (GET) exige un identificador de publicación o historia para autorizar la entrega privada.
- **Implicación de integración:** el cliente debe incluir `postId` al solicitar el medio asociado a una publicación. No se deben exponer URLs públicas ni eliminar la autorización por sesión.
- **Alcance de reconstrucción:** compositor con texto opcional, categoría, selección y previsualización de imagen, compresión en cliente, estados de carga/error, renderizado de imagen privada y compatibilidad con publicación solo de imagen.
- **Límite:** no modificar ni limpiar datos existentes; cualquier ajuste backend se limitará a un contrato concreto necesario para seguridad o integridad de medios.


### 5. Paquete 03 — Publicaciones y medios (implementación incorporada)

- **Rama:** `ux/package-01-entry`.
- **Componentes:** compositor de publicación, preparación de imagen en navegador y renderizado de medios privados en feed.
- **Archivos nuevos:** `src/features/community/prepareCommunityImage.ts`.
- **Archivos modificados:** `src/app/CommunityShell.tsx`, `src/app/rebuild.css`, `api/community.js`.
- **Comportamiento incorporado:** texto opcional; imagen opcional; permite imagen sola; previsualización y eliminación del adjunto; compresión antes de enviar; límite final de 1,5 MB; JPG/PNG/WebP; consulta de medio con `mediaId` y `postId`.
- **Protección de almacenamiento:** el handler valida el contenido antes de persistir la imagen y elimina el objeto recién creado si no logra escribir el registro de publicación.
- **Privacidad:** se mantiene el almacenamiento privado y la autorización autenticada del endpoint `media`; no se generan enlaces públicos.
- **Commits de implementación:** `9c79488e4f7a0e479bec36456b0a1c6469bf6126`, `47a8c681c9f774727e6475c3c2a91530162bd41a`, `971f874be81a9242939deca87572edc244a80fd7`, `cf6bc45498ed64aeedca1e7c2dd44eb5d6ce4b34`, `2dab3e4b16bb6b6066401dd404a6c532eb8201da`.
- **Estado:** código incorporado en la rama. No se ejecutó build, prueba real de subida/lectura ni despliegue. No se certifica como validado en navegador.


### 6. Paquete 04 — Descubrimiento, directorio y perfiles públicos

- **Rama:** `ux/package-01-entry`.
- **Componente nuevo:** `src/features/discovery/DiscoveryPage.tsx`.
- **Archivos modificados:** `src/app/api.ts`, `src/app/CommunityShell.tsx`, `src/app/rebuild.css`.
- **Experiencia incorporada:** directorio con búsqueda por alias, ciudad, biografía e intereses; tarjetas de miembros; perfil público; vista de cuentas bloqueadas y acción de desbloqueo.
- **Privacidad:** el perfil público representa únicamente los campos que entrega `member-profile`; los campos personales no visibles se filtran en el backend. Los avatares se sirven por endpoint autenticado.
- **Bloqueo:** se reutilizan `block`, `blocked` y `unblock`; el backend existente aplica exclusión de perfiles y contenido entre cuentas bloqueadas.
- **Cliente HTTP:** `src/app/api.ts` ahora admite parámetros de consulta mediante `URLSearchParams`, manteniendo el nombre de acción separado.
- **Commits de implementación:** `4d06014321f7e78496eb2dc61b80eafaf4f85280`, `8442b01fc1421d2347cd2b98d3ac8ba32cc306c7`, `87f30f806079be0a6e32283b92839822e35240b2`, `ef6e33fbd6fbcddf7d0d274574485138013f301f`, `bccb17725bbced66f91ce9e9c9cf787429600ffd`.
- **Estado:** implementación escrita e integrada en la navegación «Explorar». No se ejecutó build ni recorrido real con dos cuentas; no se declara validado en navegador.


### 7. Paquete 05 — Mensajería privada

- **Rama:** `ux/package-01-entry`.
- **Componente nuevo:** `src/features/messaging/MessagingPage.tsx`.
- **Archivos modificados:** `src/app/CommunityShell.tsx`, `src/app/rebuild.css`, `api/community.js`.
- **Experiencia incorporada:** bandeja, búsqueda de conversaciones, selección de miembro desde el directorio, hilo privado y envío de mensajes de texto.
- **Contratos reutilizados:** `inbox`, `members), `message`.
- **Corrección de privacidad backend:** `inbox` ahora omite los hilos si el interlocutor bloqueó al miembro actual, además de respetar los bloqueos realizados por el propio miembro y los estados de cuenta no activa. La consulta de contrapartes usa una sola lectura del índice de miembros, no una búsqueda individual por cada hilo.
- **Límites:** no hay adjuntos, llamadas, notificaciones push ni indicador de lectura en este paquete. No se han añadido datos de contacto externo.
- **Commits de implementación:** `8bbdcb990e67739cf984aec9bb1ca22d8869bb36`, `9faa78b32e2d8f1fdaa79013e3fc1d28a70947d5`, `9cc547268a95935b4ad206416050661c9b15d9a7`, `86cb8ba3b7a58f61c95241d58eea3da67e3d8ed0`, `d5a18a7aef8caae63b48b460ff1577dad8eda564`, `4d407acb7e238a2a3b287311afd5ef66d691a5b7`, `195affbe493f701bf9d0e1d8dcbbcaea0bb707b2`.
- **Comportamiento de confirmación:** la interfaz confirma el envío tras respuesta satisfactoria de `message`; si falla la recarga de bandeja posterior, informa que el mensaje sí fue enviado y que solo falló la actualización.
- **Estado:** implementación escrita e integrada en la navegación «Mensajes». No se ejecutó build ni prueba real con dos cuentas; no se declara validado en navegador.


## Paquete 06 — Historias efímeras

- **Rama:** `ux/package-01-entry`.
- **Componente nuevo:** `src/features/stories/StoriesBar.tsx`.
- **Archivos modificados:** `src/app/CommunityShell.tsx`, `src/app/rebuild.css`, `api/community.js`.
- **Experiencia incorporada:** carril horizontal de historias en la parte superior de Comunidad; creación con texto, imagen o ambos; previsualización y retiro de imagen; agrupación por autor; visor de historias con navegación entre las historias de cada miembro.
- **Duración:** las historias se publican con expiración de 24 horas y el listado solo muestra historias activas y no vencidas.
- **Privacidad:** se reutiliza el almacenamiento privado y el endpoint autenticado `media`, solicitando cada imagen con `mediaId` y `storyId`. El backend excluye miembros bloqueados y cuentas no activas.
- **Integridad de medios:** si falla la persistencia del registro de historia después de subir la imagen, el backend intenta eliminar el medio huérfano.
- **Manejo de errores:** la interfaz distingue el éxito de publicación de un fallo posterior al refrescar la lista.
- **Contrato reutilizado:** `stories` (GET), `story` (POST), `media` (GET con `storyId`).
- **Estado:** implementación incorporada en la rama de trabajo. No se ejecutó build, prueba de carga/lectura de medios ni recorrido en navegador. No se desplegó ni se fusionó a `main`.


## Paquete 07 — Espacio editorial independiente

- **Rama:** `ux/package-01-entry`.
- **Componente principal:** `src/features/editorial/EditorialPage.tsx`.
- **Biblioteca de contenido:** `src/features/editorial/editorialContent.ts`.
- **Integración:** destino «Editorial» en la navegación autenticada; mantiene el identificador interno `aprender` y reemplaza la pantalla provisional.
- **Experiencia:** portada editorial con artículo destacado, biblioteca en tarjetas, filtros por categoría, búsqueda por título/resumen/tema, lectura completa y enlaces a otras lecturas.
- **Contenido inicial:** cuatro artículos desarrollados sobre consentimiento, límites personales, privacidad digital y curiosidad/exploración. Cada artículo tiene introducción, secciones, recomendaciones prácticas y cierre.
- **Separación del foro:** los artículos se leen en una interfaz editorial propia; no se mezclan con publicaciones, reacciones ni comentarios del feed.
- **Diseño responsive:** portada, tarjetas y lectura adaptadas a pantallas estrechas.
- **Alcance real:** contenido editorial estático versionado en el repositorio. No existe todavía CMS, panel de edición, API editorial, comentarios editoriales ni publicación dinámica; no se simula ninguna de esas capacidades.
- **Estado:** código incorporado en la rama de trabajo. No se ejecutó build ni recorrido en navegador; no se desplegó ni se fusionó a `main`.


### 2026-12-25 — Paquete de ingeniería 08: Conectar y conversaciones temáticas

- Rama: `ux/package-01-entry`.
- Implementación: índice de 11 categorías temáticas conectado al feed existente.
- Nuevo componente: `src/features/connections/ConnectionPage.tsx`.
- Integración: `src/app/CommunityShell.tsx`; estilos: `src/app/rebuild.css`.
- Los contadores y extractos se derivan de publicaciones reales devueltas por `feed`; los temas sin publicaciones se presentan vacíos y permiten iniciar la primera conversación.
- Seleccionar un tema filtra el feed y preselecciona la categoría correspondiente en el compositor.
- No se añadieron salas privadas, membresías de grupos ni chats simulados. No se modificó el backend ni datos persistentes.
- Pruebas ejecutadas: lectura de contratos y escritura/lectura de archivos en la rama. No se ejecutó build ni navegador.
- Preview: no generado. Producción/main: sin cambios.
- Estado: implementación escrita; pendiente validación de compilación y experiencia real.


### 2026-12-25 — Paquete de ingeniería 09: navegación integrada, móvil y PWA

- Rama: `ux/package-01-entry`.
- Se añadió `InstallAppButton.tsx` con captura de `beforeinstallprompt`; el botón aparece solo si el navegador ofrece instalación.
- Navegación principal y móvil usan un manejador común; los destinos indican estado activo accesible. El acceso al perfil permanece en la barra superior.
- Se corrigió la discrepancia del compositor: ahora ofrece las 11 categorías que el backend admite (`CATEGORIES`) y que aparecen en Conectar.
- Al volver a Comunidad desde otra sección se restablece el feed sin filtro.
- Se refinó el layout móvil: saludo redundante oculto, áreas táctiles, safe areas y espacio inferior para el menú fijo.
- Manifest: nombre, descripción, colores, alcance e identificador alineados con la aplicación; se eliminó la orientación vertical forzada.
- Service worker: versión `the-circle-shell-v2`, navegación network-first con fallback offline, estáticos cache-first. `/api/` y recursos privados quedan fuera de caché. Offline cubre solo el shell; no se almacenan feed, publicaciones, mensajes, perfiles ni medios.
- Se recuperaron los archivos de GitHub y se inspeccionaron los contratos y reglas anteriores. No se ejecutó build, Lighthouse, instalación real ni pruebas en dispositivo.
- Preview: no generado. Producción/main: sin cambios.
- Estado: código y documentación incorporados; validación de runtime pendiente.


### 2026-12-25 — Paquete de ingeniería 10: estados de carga y recuperación entre secciones

- Rama: `ux/package-01-entry`.
- Objetivo: evitar que un fallo aislado de red deje inutilizable una sección o comunique que una escritura falló cuando el servidor ya la confirmó.
- Descubrimiento: el directorio y la lista de bloqueados ahora se cargan de forma independiente con `Promise.allSettled`. Si uno falla, se conserva el resultado del otro y se presenta un mensaje específico con acción de reintento.
- Mensajería: bandeja y directorio de contactos se cargan de forma independiente. Una caída de `members` ya no borra una bandeja disponible; una caída de `inbox` no impide ofrecer contactos para iniciar una conversación. Se añadió recuperación explícita.
- Historias: se añadió una acción de reintento para recuperar el listado si la primera consulta falla.
- Comunidad/feed: se incorporó un estado visible de carga y recuperación cuando no hay publicaciones disponibles. Los errores de refresco después de publicar, comentar o reaccionar ya no se presentan como si la escritura principal hubiese fallado: se informa que la operación se guardó y que solo falló la actualización de la vista.
- Estilos: estados de recuperación adaptables a pantallas estrechas, con controles táctiles.
- Archivos modificados: `src/features/discovery/DiscoveryPage.tsx`, `src/features/messaging/MessagingPage.tsx`, `src/features/stories/StoriesBar.tsx`, `src/app/CommunityShell.tsx`, `src/app/rebuild.css`.
- Verificación de contrato: revisión de las nuevas rutas de carga/reintento, independencia de los resultados parciales y distinción entre escritura confirmada y refresco fallido. No se ejecutó build, test automatizado ni navegador.
- No se generó Preview, no se desplegó y no se modificó `main` ni producción.
- Estado: implementación incorporada en la rama UX; validación runtime pendiente.


### 2026-12-25 — Paquete de ingeniería 11: identidad y progreso del perfil

- Rama: `ux/package-01-entry`.
- Se incorporó un indicador de completitud basado en cinco datos reales del perfil: alias, ciudad, presentación, intereses y avatar. Es informativo y no bloquea la participación.
- La subida de avatar ya no depende de una consulta secundaria `me` para confirmar el éxito. Tras la respuesta satisfactoria de escritura, se actualiza el estado del miembro y se invalida la imagen mediante versión de URL.
- Se añadió fallback visual a la inicial del alias si la imagen del avatar no se puede cargar.
- Se conservaron los controles separados para visibilidad de intereses personales y límites/acuerdos; no se alteró el contrato backend ni la privacidad.
- Archivos modificados: `src/features/profile/ProfilePage.tsx`, `src/app/rebuild.css`, `PRODUCT_ARCHITECTURE.md`, `BITACORA_DE_AUDITORIAS.md`.
- Verificación de código: cálculo del porcentaje desde los cinco elementos; ausencia de dependencia de `me` después de la escritura del avatar; actualización compartida del estado y fallback de imagen; documentación del paquete.
- No se ejecutó build, prueba de carga real ni navegador. No se generó Preview, no se desplegó y no se modificó `main` ni producción.


### 2026-12-25 — Paquete de ingeniería 12: identidad navegable en comunidad

- Rama: `ux/package-01-entry`.
- Autores de publicaciones y comentarios ahora son enlaces funcionales a perfiles públicos.
- Los enlaces al propio autor abren el perfil editable del miembro autenticado.
- El feed entrega indicadores de avatar derivados de registros de miembros; los bytes continúan protegidos por el endpoint privado existente.
- La vuelta desde perfil contextual regresa a Comunidad; al bloquear, el feed se refresca y vuelve a Comunidad.
- Se conserva el filtrado backend de publicaciones, comentarios, avatares y perfiles cuando hay bloqueos o cuentas inactivas.
- Archivos modificados: `src/app/CommunityShell.tsx`, `src/app/types.ts`, `src/features/discovery/DiscoveryPage.tsx`, `api/community.js`, `src/app/rebuild.css`, `PRODUCT_ARCHITECTURE.md`, `BITACORA_DE_AUDITORIAS.md`.
- Verificación de código: contratos de autor, conexiones de navegación, enriquecimiento de avatares y retorno contextual. No se ejecutó build ni navegador.
- No se generó Preview, no se desplegó y no se modificó `main` ni producción.


### 2026-12-25 — Paquete de ingeniería 13: denuncia privada de contenido

- Rama: `ux/package-01-entry`.
- Se incorporó acceso a denunciar publicaciones y comentarios de otros miembros desde el feed.
- Formulario con motivos estructurados y detalle opcional; envío al endpoint autenticado `report` que ya persistía denuncias privadas.
- Backend endurecido: no acepta denuncias de contenido propio, oculto/inexistente ni comentarios asociados a una publicación distinta de la indicada.
- Confirmación visual únicamente después de respuesta satisfactoria; error conserva el formulario para reintento.
- Los miembros no reciben acceso a la bandeja administrativa ni a acciones de moderación.
- Archivos modificados: `src/app/CommunityShell.tsx`, `api/community.js`, `src/app/rebuild.css`, `PRODUCT_ARCHITECTURE.md`, `BITACORA_DE_AUDITORIAS.md`.
- Verificación de código: controles solo aparecen para contenido ajeno; los dos tipos de destino se envían con identificadores correctos; la respuesta satisfactoria cierra el formulario; validaciones backend de autoría, estado y pertenencia del comentario.
- No se ejecutó build, pruebas automatizadas ni navegador. No se generó Preview, no se desplegó y no se modificó `main`.


---

## 2026-12-25 — Reconstrucción de experiencia · Entregable A

Se inició el cierre de experiencia integral con una mejora concreta de primera impresión y lenguaje visual:

- Se amplió la portada de acceso con tres atributos explícitos de THE CIRCLE: libertad, conexión y privacidad.
- Se vinculó cada artículo editorial a una imagen existente y pertinente del inventario del repositorio.
- Se sustituyeron las ilustraciones geométricas genéricas de la portada y tarjetas editoriales por imágenes reales.
- Se incorporó imagen de cabecera a la lectura individual y ajustes responsive para evitar desbordes en móvil.
- Se actualizaron `PRODUCT_ARCHITECTURE.md` y este registro.

Archivos: `src/app/AccessScreen.tsx`, `src/app/rebuild.css`, `src/features/editorial/EditorialPage.tsx`, `src/features/editorial/editorialContent.ts`.

Commits: `2b9ee7651273eb708d2f2a10f822eb0cc4b9ddc7`, `3aa8430822e4fc0828cbab2a382568fe71b8b68f`, `e8edd9ec9a35388abb11e9c088bf0ccf24d1b58f`, `97eb7457b0345402c41aa78f34b13326ee5bf217`, `592f1dca81a675895f2e5521d38b3ff344c42afc`.

Verificación ejecutada: revisión estática de rutas de recursos e integración de componentes. No se ejecutó build, lint ni prueba de navegador. No se generó Preview, no se desplegó y no se modificó `main` ni el almacenamiento.

Corrección complementaria del mismo entregable: la pantalla de entrada expresa de forma directa el propósito adulto de la comunidad (deseo, placer, curiosidad y vínculos); los perfiles sin ciudad dejan de mostrar Santiago como ubicación supuesta. No se modifica ningún dato de perfil.


### Integración visual adicional de la experiencia comunitaria — 25-12-2026

- El directorio temático de Conectar ahora utiliza imágenes reales del repositorio para distinguir visualmente sus categorías, con recorte adaptable y carga diferida. Se reutilizan recursos de `public/assets/editorial` y `public/assets/subgroups`; no se introducen imágenes externas.
- El perfil propio deja de presentar `Santiago · THE CIRCLE` como ubicación predeterminada. Si la persona no indicó ciudad, se muestra `Ubicación no compartida`, en coherencia con el criterio aplicado al directorio y a los perfiles públicos.
- Verificación realizada: inspección estática de los cambios y comprobación de rutas de imágenes contra el inventario del árbol Git. No equivale a compilación ni a prueba visual en navegador.

- La navegación inferior móvil utiliza ahora el mismo controlador que la navegación lateral: al volver a Comunidad restablece el filtro general y al cambiar de sección limpia el perfil público contextual cuando corresponde. Esto evita conservar estados de navegación obsoletos entre secciones.

- El feed no se sustituye por una pantalla de carga al actualizarse si ya existen publicaciones: mantiene el contenido disponible y muestra el estado de actualización por separado. La navegación móvil también expone `aria-current="page"` para identificar la sección activa a tecnologías de asistencia.


## 2026-12-25 — Protección de historias con metadatos incompletos

- Se detectó que `purgeExpiredStories()` interpretaba la ausencia de `expiresAt` como expiración y eliminaba el registro y su media asociada.
- Se cambió la condición: solo se purgan historias cuyo `expiresAt` sea un número finito y menor o igual al momento actual.
- Los registros que no se puedan descifrar o no tengan fecha de expiración se conservan; un registro dañado ya no interrumpe toda la limpieza.
- El límite global y el límite por miembro ahora cuentan únicamente historias con expiración válida, vigentes, activas y no ocultas.
- Cambio implementado en `api/community.js`.
- Commit: `471193a28a2f6b2e5d06ff50ec20fbb27a9e6598`.
- Alcance: rama `ux/package-01-entry`. No se modificó `main`, no se creó despliegue ni se ejecutó una prueba de runtime.


## 2026-12-25 — Robustez de lectura y validación automatizada de rama

- La consulta de historias ahora tolera registros de historia o perfiles individuales que no puedan descifrarse: los omite sin hacer fallar todo el carril. La fecha de expiración también debe ser numérica y vigente.
- Se incorporó `.github/workflows/build.yml` para ejecutar `npm ci` y `npm run build` en pushes a `ux/package-01-entry` y bajo ejecución manual.
- Commits: `17c0430cdbeb47e334b661b40f57cb5386906584` (API), `a2d3b05faff0260bb904a9c70b1cfa60c4e3ea23` (CI).
- Estado observado al registrar: no se encontró una ejecución de GitHub Actions para el commit de CI. El estado de commit disponible reportó un fallo de Vercel por límite de builds del plan; no equivale a un resultado de compilación de la rama. No se modificó `main` ni se inició un despliegue manual.


---

## 2026-12-25 — Cierre del bloqueo de dependencias y build reproducible

- **Rama:** `ux/package-01-entry`.
- **Causa raíz comprobada:** `package.json` declaraba `@vercel/blob@2.4.0`, pero `package-lock.json` no incluía esa dependencia ni sus dependencias transitivas. Por eso `npm ci` terminaba con `EUSAGE` antes de iniciar TypeScript.
- **Corrección:** el workflow ahora reconcilia el lockfile con `npm install --package-lock-only`, guarda el lockfile actualizado en la rama, ejecuta una instalación limpia con `npm ci` y compila con `npm run build`.
- **Evidencia de ejecución:** GitHub Actions run [51851365473](https://github.com/alcivarconsultoresec-lang/THE-CIRCLE/actions/runs/51851365473), commit de workflow `6838dc172942629a70b79e80a103fcabd549f8af`.
- **Resultado:** todos los pasos completados correctamente: reconciliación del lockfile, commit del lockfile, instalación limpia y compilación TypeScript/Vite.
- **Lockfile persistido:** commit generado por el workflow `9bf3c280c24ed81dd76acad5797a83ac979b84d0`. Se verificó que la raíz de `package-lock.json` incluye `@vercel/blob: 2.4.0`.
- **Estado de producción:** `main` permanece en `0450ace74c58d1a15f27ce8f684ff607275ae474`; no se hizo merge ni despliegue manual. El estado Vercel sigue reportando `build-rate-limit`, independiente del build exitoso de GitHub Actions.
- **Alcance de la validación:** compilación automatizada confirmada. No equivale a pruebas E2E, recorrido real en navegador, validación de almacenamiento en producción ni certificación de la experiencia completa.


## 2026-12-26 — Preparación de candidata para despliegue

- Comparación GitHub: `ux/package-01-entry` está 167 commits por delante de `main`, sin divergencia (`behind_by: 0`). El commit base de `main` es `0450ace74c58d1a15f27ce8f684ff607275ae474`.
- La rama de trabajo tiene un workflow de GitHub Actions que reconcilia el lockfile, ejecuta `npm ci` y `npm run build`. Las ejecuciones registradas `51851365473` y `51851461348` finalizaron correctamente.
- El proyecto Vercel `the-circle-community` tiene configurado un Ignored Build Step que cancela la rama `ux/package-01-entry` salvo que el mensaje del commit incluya `[preview]`. Esta condición está en la configuración del proyecto, no en `vercel.json`.
- El proyecto tiene SSO habilitado para Preview. Un despliegue Preview puede requerir acceso autenticado para su revisión.
- Se solicita una nueva ejecución Preview con un commit documental etiquetado `[preview]`; esto no modifica `main`, alias productivo ni datos persistentes.
- La compilación exitosa no certifica E2E, autenticación en runtime, carga/lectura de medios, moderación ni comportamiento visual en dispositivos. Esos puntos requieren revisión de la candidata desplegada antes de autorizar producción.
- La producción no se modifica en esta etapa.


### Actualización de cierre — candidata Vercel disponible

- **Preview:** https://the-circle-community-gdz5ursz5.vercel.app
- **Deployment:** `dpl_DVex17kr17suDVbXu932dr5BKwd2`; estado consultado: `READY`.
- **Commit:** `cb326bf8588395b40ea334998b8cbf437612bc3f`; rama `ux/package-01-entry`.
- **Build Vercel:** ejecutó `npm run build` → `tsc -b && vite build`; 2250 módulos transformados; compilación y despliegue completados.
- **Diagnóstico corregido:** el Ignored Build Step se superó con el marcador `[preview]` en el mensaje del commit. Vercel no estaba imposibilitado de desplegar.
- **Pull request:** [#3 — candidata integral para producción](https://github.com/alcivarconsultoresec-lang/THE-CIRCLE/pull/3), abierto contra `main`; la última consulta indica `mergeable: true`.
- **CI posterior al commit candidato:** run `51969426253` iniciado; en la última consulta estaba ejecutando la instalación limpia de dependencias. No se registra como exitoso hasta que termine.
- **Límite de verificación:** el despliegue está READY, pero no se pudo ejecutar un recorrido E2E en navegador desde esta sesión. El proyecto declara SSO para Preview; la comprobación interactiva requiere acceso autorizado.
- **Producción:** no se fusionó el PR ni se alteró el deployment productivo.


- Nota de alineación: este commit documental vuelve a solicitar Preview para que el despliegue candidato corresponda al último SHA de la rama y de la PR. No modifica código de producto ni datos.


## Registro 006 — Identidad visual y verbal transversal

- **Fecha:** 26 de diciembre de 2026
- **Rama:** `ux/package-01-entry`
- **Alcance:** actualizar la identidad visual y el lenguaje del acceso, comunidad y editorial sin modificar contratos de API, persistencia ni flujos de publicación.
- **Dirección cromática:** carmín `#8F1028`, borgoña `#410D19`, carbón `#171416`, naranja quemado `#D96828`, dorado antiguo `#B18A49`, púrpura `#542D65`; superficies cálidas para lectura y composición.
- **Implementación:** tokens centrales actualizados; nueva capa `src/styles/identity.css` cargada desde `src/main.tsx`; aplicación visual a acceso, shell comunitario, navegación móvil, perfil, discovery y editorial.
- **Identidad verbal:** se sustituyó el tono institucional/light por un lenguaje más adulto, sugerente y directo alrededor de deseo, curiosidad, complicidad y exploración. Se mantienen +18, consentimiento, privacidad y ausencia de presión como condiciones del producto.
- **Copy actualizado:** `src/app/AccessScreen.tsx`, `src/app/CommunityShell.tsx`, `src/features/editorial/EditorialPage.tsx`, `src/features/editorial/editorialContent.ts`.
- **Preservación:** no se modificaron endpoints, autenticación, carga de imágenes, feed, perfiles ni almacenamiento.
- **Verificación:** cambios guardados en GitHub. Pendiente ejecutar build del commit de cierre y revisar Preview en escritorio/móvil; no se declara validación visual completa hasta esa revisión.
- **Estado:** paquete de identidad implementado en rama de trabajo; no integrado a `main`.

- **Cierre de paquete:** se solicita Preview deliberado mediante el commit de cierre marcado `[preview]`.

- **Extensión del paquete:** el tono se aplicó también a discovery, mensajes privados, historias y exploración temática: `src/features/discovery/DiscoveryPage.tsx`, `src/features/messaging/MessagingPage.tsx`, `src/features/stories/StoriesBar.tsx` y `src/features/connections/ConnectionPage.tsx`.

- **Preview de cierre ampliado:** se genera una nueva Preview con el conjunto transversal completo; commit de cierre marcado `[preview]`.


## Corrección 007 — eliminación del fondo marfil

- **Fecha:** 26 de diciembre de 2026
- **Motivo:** la Preview conservaba superficies marfil por tokens y reglas heredadas; esto contradecía la paleta aprobada.
- **Decisión:** fondos estructurales carbón `#171416` y borgoña oscuro `#24171D`; tarjetas y superficies secundarias en carbón/borgoña `#2B2027` y `#41212B`; texto claro `#F3E8E8`; acentos carmín, naranja, dorado y púrpura.
- **Implementación:** `src/styles/identity.css` actualizado con overrides globales para body/root, acceso, comunidad, formularios, tarjetas, perfiles, discovery, mensajes, editorial y navegación.
- **Criterio:** el marfil deja de utilizarse como fondo de página o superficie principal. La paleta aprobada se interpreta como una experiencia de base oscura, no como una interfaz clara teñida de rosa.
- **Alcance:** solo capa visual; no se alteran funcionalidades, endpoints ni persistencia.
- **Validación:** commit enviado a Preview; build y comprobación visual se registran por separado cuando concluyan.

- **Preview de corrección:** generar deployment de revisión con la paleta oscura aplicada; commit marcado `[preview]`.


## Registro 008 — Atmósfera visual, medios y transiciones

- **Fecha:** 26 de diciembre de 2026
- **Rama:** `ux/package-01-entry`
- **Motivo:** revisión de la Preview con capturas reales: el módulo Historias aún conservaba fondo crema y algunas imágenes del feed incluían bandas claras integradas en el archivo original.
- **Superficies:** Historias pasa a una composición carbón/borgoña con reflejos radiales, líneas orbitales discretas y bordes dorados; los estados de creación y visualización de historias también adoptan la paleta oscura.
- **Medios:** las imágenes de publicaciones se presentan en un marco vertical centrado, con recorte de las bandas laterales incorporadas en ciertos artes. No se modifica el archivo almacenado ni la persistencia de medios.
- **Movimiento:** se incorporan transiciones nativas entre secciones mediante View Transitions API, con alternativa inmediata en navegadores no compatibles y respeto de `prefers-reduced-motion`.
- **Microinteracciones:** elevación sutil en historias, acento lateral al pasar sobre publicaciones y respuesta cromática breve en acciones; sin partículas, animaciones continuas ni WebGL decorativo.
- **Rendimiento:** se priorizan CSS/SVG y propiedades de transformación/opacidad; no se incorpora Three.js ni carga de modelos 3D en esta fase. La profundidad se resuelve con capas, gradientes, sombras y geometría circular, coherente con el símbolo de marca.
- **Archivos modificados:** `src/app/rebuild.css`, `src/app/CommunityShell.tsx`.
- **Preservación:** sin cambios a autenticación, endpoints, almacenamiento, carga de imágenes ni contratos del feed.
- **Verificación:** cambios registrados en la rama de trabajo. Build y estado de Preview se comprobarán por separado; el encuadre final de imágenes debe revisarse con la Preview en escritorio y móvil.
- **Producción:** no se modifica `main`, no se fusiona la PR y no se promociona ningún deployment.


## Registro 009 — Accesibilidad y contraste tipográfico

- **Fecha:** 26 de diciembre de 2026
- **Rama:** `ux/package-01-entry`
- **Motivo:** observación de etiquetas y textos de acento rojo apagado, con lectura insuficiente sobre superficies carbón y borgoña.
- **Criterio:** separar color de marca de color funcional de texto. El carmín oscuro se conserva para superficies y elementos de marca; no se usa como texto pequeño sobre fondos oscuros.
- **Paleta funcional de texto:** texto principal `#F7EFF0`; secundario `#D8C9CD`; terciario `#BFAEB4`; acento legible `#FF9AA5`; dorado legible `#F2D39A`; foco `#FFC36E`.
- **Cobertura:** títulos, párrafos, metadatos, etiquetas, estados, enlaces, botones, tabs, placeholders, feed, perfiles, editorial, mensajería, navegación y mensajes de error/éxito.
- **Foco y accesibilidad:** contorno visible de alto contraste, placeholders más legibles, estados deshabilitados diferenciados y ajuste para `prefers-contrast: more`.
- **Archivo:** `src/styles/identity.css`.
- **Verificación:** el cambio queda registrado en rama; falta confirmación de build/Preview y revisión visual de todas las secciones. No se declara auditoría WCAG completa ni se inventan ratios medidos sin inspección renderizada.
- **Producción:** sin cambios; no se fusiona PR ni se promueve deployment.


## Registro 010 — Contraste de Explorar en escritorio y móvil

- **Fecha:** 26 de diciembre de 2026
- **Rama de continuidad:** `ux/package-01-entry` (se mantiene la misma rama; no se crea otra).
- **Problema:** textos de encabezado, pestañas, contadores, tarjetas y acciones de Explorar podían heredar colores claros/oscuros incompatibles de estilos anteriores.
- **Corrección:** se fijan pares explícitos de color de texto y superficie para el encabezado, pestañas Directorio/Bloqueados, buscador, tarjetas de miembros, etiquetas de intereses, perfil público, estados vacíos y acciones.
- **Responsive:** reglas compartidas y refuerzo móvil; la corrección aplica tanto a escritorio como a móvil.
- **Archivo:** `src/styles/identity.css`.
- **Preservación:** sin cambios en datos, directorio, perfiles, bloqueo, mensajes ni autenticación.
- **Verificación:** pendiente build y revisión renderizada en ambos tamaños; no se declara conformidad visual hasta revisar la Preview.
- **Flujo de trabajo:** continuar sobre `ux/package-01-entry`; evitar ramas nuevas para este paquete. No fusionar a `main` ni modificar producción sin autorización.


## Registro 011 — Superficies marfil y contraste en tarjetas temáticas

- **Fecha:** 26 de diciembre de 2026
- **Rama:** `ux/package-01-entry`; se continúa sobre la rama existente.
- **Evidencia:** captura móvil aportada por el usuario. Las tarjetas de resumen y la tarjeta temática «Conversación libre» aparecen en marfil; varios textos quedan prácticamente ilegibles. El bloque «Conversación reciente» repite el problema.
- **Causa identificada en CSS:** reglas tardías de `src/app/rebuild.css` restablecían fondos claros y tipografía oscura para `.tc-connections__summary`, `.tc-topic-card`, `.tc-topic-card__latest` y `.tc-connections__note`. La capa de identidad no estaba anulando de forma completa esas reglas heredadas.
- **Corrección:** se añaden overrides explícitos en `src/styles/identity.css` para resumen, tarjetas temáticas, iconos, contadores, títulos, descripciones, bloque de conversación reciente, acciones, buscador, nota informativa y estado vacío. Superficies carbón/borgoña y texto claro de alto contraste; dorado y rosa claro quedan reservados para acentos legibles.
- **Responsive:** mismos pares de contraste para escritorio y móvil; se conserva la composición y el contenido.
- **Alcance:** corrección visual solamente. No se alteran publicaciones, datos, navegación, API, autenticación ni almacenamiento.
- **Commit de código:** `441e7a0834c4bf66190c567b6ef1910aff8ee416`.
- **Validación:** requiere despliegue de Preview y revisión visual posterior. No se declara certificación WCAG ni se afirma que el navegador ya muestre el cambio antes de que termine el deployment.
- **Producción:** `main` y producción permanecen intactos; no se fusiona ni promociona.


## Registro 012 — Corrección directa de superficies Conectar y actualización de caché

- **Fecha:** 26 de diciembre de 2026
- **Evidencia:** el usuario confirmó que el deployment anterior seguía mostrando superficies marfil. Se revisó el componente real `src/features/connections/ConnectionPage.tsx`, no solo los selectores CSS.
- **Causa:** las reglas heredadas de `src/app/rebuild.css` definen explícitamente fondos claros para `.tc-connections__summary` y `.tc-topic-card`. El parche CSS previo no produjo el resultado esperado en el cliente observado; no se debe considerar corregido por el mero estado READY del deployment.
- **Corrección reforzada:** se fijan colores de superficie y tipografía directamente en los nodos React que generan los bloques visibles: estadísticas, tarjeta temática, icono, contador, título, descripción, bloque de conversación reciente, textos y acción. Así se evita depender de la precedencia de las reglas globales para estos elementos.
- **Caché PWA:** se incrementa el identificador de caché del service worker de `the-circle-shell-v2` a `the-circle-shell-v3`, forzando la sustitución del shell previamente almacenado cuando se activa el nuevo worker.
- **Archivos:** `src/features/connections/ConnectionPage.tsx`, `public/sw.js`.
- **Commits:** `2c5afe357112a61c70417936ae86ac86956ca39a` (componente) y `3a2f09536558c3df9fd56f587fbe6303dd1790e6` (caché).
- **Validación:** pendiente de deployment y confirmación visual en el dispositivo del usuario. No se declara resuelto hasta comprobar que desapareció el fondo blanco.
- **Rama:** se mantiene `ux/package-01-entry`. Producción y `main` sin cambios.


## Registro 013 — Lienzo editorial y lectura de artículos

- **Fecha:** 26 de diciembre de 2026
- **Evidencia:** nueva captura de escritorio del artículo de la categoría «Consentimiento». Se observa una hoja blanca central sobre el fondo oscuro de la aplicación; el encabezado/eyebrow también tiene contraste insuficiente. Este defecto es distinto de las tarjetas de Conectar.
- **Causa funcional:** el sistema de identidad había aplicado la paleta oscura a la navegación y algunas tarjetas editoriales, pero no había cubierto de forma completa el contenedor de lectura `.tc-editorial--reading`, `.tc-article` y los elementos tipográficos internos.
- **Corrección:** overrides explícitos para el lienzo editorial, la página de lectura, encabezados, metadatos, entradilla, secciones, listas, filtros, tarjetas, bloque de cierre y lecturas relacionadas. Se retira el tratamiento de hoja blanca; superficies carbón/borgoña y texto claro con acentos dorados.
- **Responsive:** la misma paleta se aplica a escritorio y móvil.
- **Archivo:** `src/styles/identity.css`.
- **Commit:** `4c9241eb42a2bc0f5f18559f1be96ce93bd0f4e4`.
- **Validación:** pendiente de Preview y revisión visual real; no se declara resuelto por anticipado.
- **Rama:** `ux/package-01-entry`. No se crea rama nueva, no se modifica `main` ni producción.


## Registro 014 — Recuperación de contraseña y cabecera de Comunidad

- **Fecha:** 26 de diciembre de 2026
- **Solicitud:** añadir recuperación de contraseña y dar más carácter visual al inicio de Comunidad.
- **Cabecera:** se sustituye el encabezado tipográfico simple por una pieza visual inmersiva que reutiliza el recurso editorial existente `/assets/editorial/hero-santiago.webp`. Incluye degradados de legibilidad, mensaje de bienvenida y CTA para enfocar el compositor. No se introduce una imagen de stock adicional ni se altera el feed.
- **Recuperación:** se añade el recorrido de solicitud y restablecimiento. El backend genera un token aleatorio, almacena únicamente su hash, limita su vigencia a 30 minutos, lo consume una sola vez y actualiza el hash scrypt de la contraseña. La respuesta no revela si el correo existe.
- **Proveedor de correo:** integración HTTP con Resend, sin dependencia adicional. Para activar el envío en Vercel Preview/Production se requieren las variables `RESEND_API_KEY`, `THE_CIRCLE_EMAIL_FROM` (remitente verificado en Resend) y `THE_CIRCLE_PUBLIC_URL` (URL HTTPS estable de la aplicación). Sin estas variables, el endpoint responde con error explícito y no simula haber enviado el correo.
- **Interfaz de acceso:** incorpora «¿Olvidaste tu contraseña?», solicitud de enlace, formulario de nueva contraseña y retorno al inicio de sesión.
- **Archivos:** `api/community.js`, `src/app/AccessScreen.tsx`, `src/app/CommunityShell.tsx`, `src/styles/identity.css`, `public/sw.js`.
- **Caché:** service worker incrementado a `the-circle-shell-v4`.
- **Seguridad:** enlace de un solo uso, vencimiento a 30 minutos, almacenamiento privado cifrado heredado, contraseña nueva de 10–128 caracteres. La entrega real del correo depende de configurar las tres variables de entorno.
- **Validación:** pendiente de compilación Preview y prueba end-to-end de envío/consumo de enlace tras configurar Resend. No se declara recuperación operativa hasta esa prueba.
- **Rama:** `ux/package-01-entry`. No se crea otra rama ni se modifica `main`/producción.

- **Nota de despliegue:** el proyecto utiliza un Ignored Build Step que permite compilar la Preview de esta rama cuando el mensaje de commit incluye `[preview]` (el código del comando devuelve un estado distinto de cero en ese caso).


## Registro 015 — Living Splash editorial y material visual proporcionado

- **Fecha:** 26 de diciembre de 2026.
- **Objetivo:** sustituir las cabeceras rígidas por un recurso visual editorial ligero, continuo y reutilizable en todas las secciones principales.
- **Componente compartido:** `src/features/community/LivingSplash.tsx`.
- **Secciones conectadas:** Comunidad, Explorar, Editorial, Conectar, Mensajes y Perfil.
- **Tratamiento:** máscara inferior para fundir la fotografía con el fondo carbón, velos en gradiente para contraste, encuadres por variante, escala de entrada sutil, hover discreto y soporte `prefers-reduced-motion`. No se utiliza carrusel ni tarjeta flotante.
- **Fotografías:** se prepararon copias WebP conservando resolución y proporciones de las cuatro imágenes adjuntas por el usuario. Paquete con rutas finales `public/assets/splash/`:
  - `splash-exploracion.webp` — vertical, 864×1152.
  - `splash-cine-debate.webp` — 1344×756.
  - `splash-comunidad.webp` — 1344×756.
  - `splash-partners.webp` — 1344×756.
- **Asignación:** Comunidad y Mensajes usan comunidad; Editorial usa cine/debate; Explorar y Conectar usan partners; Perfil usa exploración. La imagen de exploración se reserva para un contexto específico, no para la portada general.
- **Importante:** los cuatro binarios se procesaron y empaquetaron en `the-circle-splash-assets.zip`, pero deben incorporarse al repositorio en `public/assets/splash/` para que las rutas del componente resuelvan. No se sustituirán por imágenes genéricas del banco. La implementación del componente queda en la rama; la entrega visual no se considera completa hasta confirmar esos cuatro archivos en el árbol del repositorio y en la Preview.
- **Archivos de código:** `src/features/community/LivingSplash.tsx`, `src/app/CommunityShell.tsx`, `src/features/discovery/DiscoveryPage.tsx`, `src/features/editorial/EditorialPage.tsx`, `src/features/connections/ConnectionPage.tsx`, `src/features/messaging/MessagingPage.tsx`, `src/features/profile/ProfilePage.tsx`, `src/styles/identity.css`, `public/sw.js`.
- **Caché:** service worker incrementado a `the-circle-shell-v5`.
- **Rama:** `ux/package-01-entry`. Sin cambios en `main` ni en producción.


## Registro 015 — Living Splash: integración editorial compartida

- **Fecha:** 26 de diciembre de 2026.
- **Rama:** `ux/package-01-entry`.
- **Componente compartido:** `src/features/community/LivingSplash.tsx`, ya conectado a Comunidad, Explorar, Editorial, Conectar, Mensajes y Perfil. Se conserva una única implementación con variantes por sección.
- **Fotografías seleccionadas:** exclusivamente las cuatro imágenes entregadas por el usuario. Mapeo: comunidad, cine/debate, partners y exploración. Se documentaron las rutas definitivas bajo `public/assets/splash/`.
- **Optimización local:** se preparó un paquete WebP con las cuatro fotografías, manteniendo las dimensiones de origen y calidad alta. Paquete de transferencia: `the-circle-splash-assets.zip`.
- **Integración visual:** se refinó la capa de velos del Living Splash para fundir bordes laterales, superiores e inferiores con el fondo carbón/borgoña; se mantiene el movimiento de entrada sutil, zoom mínimo al hover y respeto por `prefers-reduced-motion`. Se evita el efecto de banner/tarjeta independiente.
- **Archivos modificados en esta intervención:** `src/styles/identity.css`, `public/assets/splash/README.md`.
- **Importante — estado de los binarios:** la rama todavía no contiene los cuatro archivos WebP; el conector disponible permite modificar texto y crear blobs con contenido codificado, pero no puede leer directamente los binarios adjuntos del entorno de trabajo. El ZIP se ha preparado para transferirlos sin perder calidad. Por tanto, no se declara completa ni publicada la integración fotográfica hasta que esos cuatro archivos estén presentes en el repositorio.
- **Preview base comprobada:** deployment READY `https://the-circle-community-h0rlkp4cx.vercel.app`, commit previo `678e58f`. La Preview de ese commit aún no contiene las cuatro fotografías.
- **Producción:** sin cambios. No se hizo merge.


## Registro 016 — Imagen del encabezado de Explorar
- Incidencia: el encabezado de Explorar no mostraba imagen porque la variante `discovery` no tenía archivo asignado.
- Corrección: asignada exclusivamente `/assets/splash/splash-exploracion.webp` a `discovery`; Perfil queda sin fotografía para evitar duplicados.
- Rama: `ux/package-01-entry`. No se modifica `main` ni producción.


## Registro 017 — Auditoría integral de la base de producción y continuidad de la rama

- **Fecha:** 26 de diciembre de 2026.
- **Rama auditada:** `ux/package-01-entry`.
- **Commit de código examinado:** `b227c0de7ac91998caa22f1ec33bffb9d253622a5`.
- **Commit de integración en producción:** `c8c5026f968e71fba9a867641decf36677c47ed5`.
- **Estado de rama:** se adelantó `ux/package-01-entry` por fast-forward hasta el commit de integración `c8c5026`. No se creó una rama nueva ni se modificó el código de la aplicación durante esta auditoría.
- **Alcance:** inventario del repositorio, lectura estática de los módulos principales y API, revisión de identidad visual y recursos, comparación Git, verificación de CI, estado de Vercel y comprobaciones HTTP de producción.
- **Tipo:** auditoría integral estática + comprobaciones de despliegue. No equivale a una prueba E2E de navegador.

### 1. Resultado ejecutivo

La base aprobada tiene una identidad visual reconocible, un propósito mejor expresado y una arquitectura frontend más ordenada que las versiones anteriores. El contraste entre lenguaje delicado y fotografía editorial provocadora es una decisión de dirección de arte acertada para THE CIRCLE: comunica sensualidad y curiosidad sin convertir la interfaz en una estética de discoteca o un club VIP.

La implementación merece conservarse como línea base. La auditoría, sin embargo, separa la calidad de la experiencia visual de la preparación operativa para recibir público: hay funcionalidades de convivencia, moderación, contacto y gestión de cuenta que todavía requieren cierre.

**Veredicto:** base visual y de producto suficientemente sólida para continuar construyendo sobre ella. No se certifica todavía una apertura pública irrestricta ni la capacidad de atender 500 miembros con uso intensivo.

### 2. Repositorio y control de versiones

El árbol de la rama contenía **87 archivos rastreados** en el momento del inventario:
- 24 archivos bajo `src/`.
- 1 función de API bajo `api/`.
- 48 recursos bajo `public/`.
- 14 archivos restantes de configuración, documentación y gestión de dependencias.

La comparación anterior al fast-forward indicaba que la rama de trabajo estaba cero commits por delante y un commit por detrás de `main`; el único desfase era el commit de merge que acababa de promover la versión aprobada. Se adelantó la rama de trabajo de forma no destructiva al mismo commit de producción. Esto deja una base común para continuar sin bifurcar innecesariamente el historial.

### 3. Compilación y despliegue real

**GitHub Actions**
- Workflow: `THE CIRCLE · Build`.
- Run: [51993205648](https://github.com/alcivarconsultoresec-lang/THE-CIRCLE/actions/runs/51993205648).
- Resultado: **success**.
- Commit probado: `b227c0d`.
- Pasos observados como satisfactorios: instalación limpia de dependencias, reconciliación del lockfile, compilación TypeScript y build de producción Vite.

El repositorio dispone de script `lint`, pero esta auditoría no ejecutó ni certificó lint. El script `package.json` tampoco define una suite de pruebas automatizadas de producto.

**Vercel Production**
- Proyecto: `the-circle-community`.
- Deployment: `dpl_Dy6WYgDN4XYZbXLZGCu61Q1cTxGP`.
- Commit: `c8c5026`, rama `main`.
- Estado observado: **READY**.
- Dominio principal: https://the-circle-community.vercel.app/
- Comprobación HTTP del documento principal: **200 OK**.
- Los cuatro recursos WebP de cabecera devolvieron **200 OK** en el dominio de producción.

El estado READY y las respuestas HTTP confirman despliegue y disponibilidad de recursos; no prueban por sí solos los recorridos interactivos ni la persistencia de una cuenta real.\n\n**Preview documental de la auditoría:** el commit de bitácora `241ef55e14bfd787347f0ab3fd99807308d8b939` produjo una Preview por la regla `[preview]` del proyecto. Deployment `dpl_9u6pc1HpXi4Ap1xFaFCvoNnTC2oz`, estado **READY**, URL https://the-circle-community-3wvniggll.vercel.app. El código de aplicación es el mismo que la base de producción; este Preview corresponde a la actualización documental y no sustituye ni modifica producción.

### 4. Identidad visual, fotografía y coherencia entre secciones

**Componente compartido:** `src/features/community/LivingSplash.tsx`. Se utiliza en Comunidad, Explorar, Editorial, Conectar, Mensajes y Perfil. La implementación comparte estructura y tratamiento, pero permite variantes por contexto.

**Recursos propios confirmados en el repositorio y en producción:**
- `splash-comunidad.webp` — Comunidad.
- `splash-cine-debate.webp` — Editorial.
- `splash-partners.webp` — Conectar / temas.
- `splash-exploracion.webp` — Explorar.
- Mensajes y Perfil no reutilizan esas imágenes en el encabezado.

Los cuatro archivos existen en `public/assets/splash/` y las cuatro rutas responden HTTP 200 en producción. Esto resuelve las antiguas anotaciones de los registros 015 que señalaban que los binarios todavía no estaban incorporados. La numeración 015 aparece duplicada en el historial; esta entrada y la 016 son la referencia posterior para el estado de los recursos.

**Impresión de dirección de arte:** el contraste entre tipografía suave, mensajes breves y fotografía más intensa aporta tensión visual y personalidad. La imagen debe seguir teniendo una función narrativa: Comunidad representa pertenencia; Editorial, conversación/cultura; Conectar, encuentro; Explorar, curiosidad. Conviene mantener universos visuales diferenciados y evitar volver a repetir la misma imagen por comodidad.

**Hallazgo menor:** `index.html` mantiene `theme-color="#F7F2E7"`, un valor claro heredado que contradice la identidad oscura actual. No invalida el renderizado, pero puede producir una barra de navegador/PWA incoherente en dispositivos compatibles. Corregirlo en el próximo paquete visual.

**Deuda de estilos:** `src/styles/identity.css` ha crecido como una capa de overrides acumulados sobre estilos heredados que todavía contienen superficies marfil. Las reglas tardías corrigen buena parte de esas superficies, pero el enfoque aumenta la probabilidad de regresiones y hace más difícil razonar sobre precedencia. Conviene consolidar selectores por componente cuando se trabaje cada sección; no hace falta reescribir todo ahora.

### 5. Evaluación funcional por dominio

| Dominio | Evidencia en código | Evaluación de auditoría |
|---|---|---|
| Acceso y registro | Registro, login, confirmación +18, recuperación y cambio de contraseña | Flujo implementado; recuperación depende de Resend y variables de entorno, sin prueba E2E de correo |
| Comunidad / feed | Publicaciones, texto e imagen, comentarios, reacciones y estados de carga/error | Integración con API presente; feed limitado a los últimos 100 registros consultados, sin paginación |
| Historias | Publicación de texto/imagen, visor, caducidad a 24 h, máximo 3 activas por miembro | Reglas y rutas presentes; sin prueba real de extremo a extremo |
| Perfil | Alias, ciudad, biografía, intereses, preferencias, visibilidad y avatar | Buena separación de campos privados/visibles; el perfil reconstruido no presenta acción para eliminar cuenta |
| Explorar | Directorio, búsqueda, perfil público, bloqueo/desbloqueo y denuncia | Base funcional en código; no se probó interacción en navegador |
| Mensajes | Bandeja, selección de miembros, conversación y denuncia | Envío implementado; falta control previo de solicitudes/consentimiento para iniciar contacto |
| Editorial | Categorías, búsqueda, artículos y lectura | Experiencia editorial independiente del feed; el contenido está codificado localmente, no administrado desde CMS |
| Conectar | Catálogo de 11 temas, búsqueda y acceso a conversaciones filtradas | Es un directorio temático, no una sección de alianzas/partners |
| Partners | Endpoint `partner-inquiry` y almacenamiento de solicitudes | No se encontró un formulario equivalente conectado en la interfaz reconstruida |
| Moderación | API de denuncias, consulta administrativa y acción de ocultar/suspender | Contratos backend presentes; no se encontró un flujo de panel de moderación integrado en la experiencia nueva |

### 6. Hallazgos prioritarios

| ID | Hallazgo | Severidad | Evidencia / impacto |
|---|---|---|---|
| A-01 | Mensajería sin solicitud de contacto ni aceptación previa | **Alta** | La API permite enviar a cualquier miembro activo si no existe bloqueo. No hay bandeja de solicitudes, permiso de contacto ni controles de frecuencia visibles. Es un riesgo directo de mensajes no solicitados y afecta especialmente la experiencia de seguridad de mujeres. |
| A-02 | Ausencia de limitación de intentos en autenticación y acciones sensibles | **Alta** | En el handler examinado no se identificó rate limiting para login, registro, recuperación ni envío de mensajes. Aumenta exposición a fuerza bruta, spam y abuso automatizado. |
| A-03 | Límite de 500 miembros no atómico | **Alta** | El registro consulta el total y luego crea la cuenta; esa comprobación no es una reserva transaccional de capacidad. Registros simultáneos pueden superar el máximo declarado. |
| A-04 | Eliminación de cuenta no expuesta ni garantizada | **Alta** | Existe endpoint `delete-account`, pero no se encontró un control para ejecutarlo desde el perfil reconstruido. El borrado recorre colecciones con límites fijos, silencia errores y no incluye solicitudes de partners ni tokens de recuperación. No debe prometerse eliminación integral hasta reconstruir y verificar el proceso. |
| A-05 | Moderación sin consola operativa completa | **Alta** | Existen endpoints para listar denuncias y moderar contenido, pero no se encontró una interfaz completa de cola, resolución, historial y seguimiento en el nuevo frontend. |
| A-06 | Navegación por sección no sincronizada con URL | **Media** | El contenedor usa estado local para cambiar de sección; no hay router ni sincronización de rutas para cada destino. Recargar o compartir un enlace profundo no conserva la sección concreta. |
| A-07 | Formulario de partners ausente en la interfaz | **Media** | El backend conserva el contrato `partner-inquiry`, pero la sección Conectar actual presenta temas y no ofrece ese formulario. |
| A-08 | Capacidad y almacenamiento no certificados para 500 miembros | **Alta** | Vercel Blob almacena registros JSON cifrados y medios privados. La API realiza listados amplios y consultas repetidas; feed e inbox tienen límites fijos, no hay paginación completa ni cuota global/por miembro de medios publicados. El límite de 1,5 MB por imagen no equivale a una política de almacenamiento sostenible. |
| A-09 | Verificación de edad y correo limitada | **Media** | El registro solicita declaración de mayoría de edad; no se encontró verificación efectiva de edad ni verificación de correo. La declaración +18 no debe describirse como identidad/edad verificada. |
| A-10 | Metadato de color del navegador desactualizado | **Baja** | `index.html` mantiene `theme-color` marfil mientras el producto usa fondos carbón/borgoña. |

### 7. Fortalezas técnicas que conviene preservar

- Contraseñas derivadas con scrypt y sal individual.
- Sesiones firmadas con HMAC, cookie HttpOnly, Secure y SameSite=Lax.
- Registros JSON cifrados con AES-256-GCM y objetos privados en Vercel Blob.
- Las rutas de lectura de avatar y medios requieren sesión y comprueban relaciones de acceso/bloqueo.
- Los perfiles permiten controlar por separado la visibilidad de intereses personales y límites.
- Las acciones de bloqueo se aplican en consultas de directorio, feed, historias y mensajes.
- El procesamiento de imágenes reduce dimensiones y peso en cliente; la API vuelve a validar MIME y tamaño.
- La interfaz contempla estados de carga, error, vacío y confirmación en varias áreas.
- El sistema visual respeta `prefers-reduced-motion` en las transiciones y animaciones revisadas.

Estas fortalezas son hallazgos de código, no sustituyen pruebas de seguridad ni verificación de configuración real de secretos.

### 8. Limitaciones y pruebas no realizadas

No se ejecutaron en esta auditoría:
- Registro y login con una cuenta nueva de extremo a extremo.
- Recuperación de contraseña mediante correo real.
- Publicación, carga y lectura de medios con una cuenta real.
- Recorridos de bloqueo, denuncia, moderación y eliminación de cuenta.
- Pruebas de mensajes entre dos miembros.
- Pruebas visuales de navegador en escritorio, tablet y móvil para cada sección.
- Auditoría WCAG con lector de pantalla, teclado y medición de contraste renderizado.
- Pruebas de carga, concurrencia, consumo de Blob o penetración.

Por ello, no se declara certificación funcional, de seguridad, accesibilidad ni escalabilidad. Sí se certifican el build de CI observado, el estado READY de producción y las respuestas HTTP 200 indicadas.

### 9. Impresión general y decisión de continuidad

La versión actual tiene algo que las anteriores no habían conseguido consolidar: una voz visual y editorial propia. La suavidad de la interfaz evita que el contenido provocador resulte tosco; la fotografía evita que el proyecto se vuelva una aplicación fría o meramente informativa. La experiencia empieza a sentirse como una comunidad adulta con un punto de vista, no como una plantilla social genérica.

Recomiendo preservar esta dirección. No conviene perseguir más efectos por sí mismos ni sustituir estas imágenes por recursos genéricos. El siguiente enriquecimiento visual debe ampliar la intensidad y variedad de los contextos, sin perder elegancia, legibilidad ni coherencia.

La principal reserva ya no es estética: es de convivencia y operación. Antes de invitar a un grupo amplio, la mensajería necesita control de contacto y la moderación debe poder operar de verdad. También debe completarse la eliminación de cuenta y establecer límites de uso/almacenamiento verificables.

**Estado de la base:** integrada en producción y con build correcto; apta para continuar desarrollo controlado. No se declara lista para apertura pública irrestricta.

### 10. Cambios realizados por esta auditoría

- Se adelantó por fast-forward `ux/package-01-entry` al commit de producción `c8c5026`, sin crear ramas.
- Se actualizó únicamente este documento de bitácora.
- No se modificó código de aplicación, API, recursos, datos persistentes ni variables de entorno.
- No se borraron cuentas, publicaciones, mensajes, historias ni archivos.


## Registro 018 — Solicitud de contacto y consentimiento previo para mensajería privada

- **Fecha:** 26 de diciembre de 2026.
- **Rama:** `ux/package-01-entry`.
- **Objetivo:** cerrar el hallazgo A-01 del Registro 017. Evitar que un miembro pueda iniciar mensajes privados no solicitados a cualquier persona del directorio.
- **Implementación backend (`api/community.js`):**
  - Se incorporaron solicitudes de contacto con estados pendientes, aceptadas, rechazadas y canceladas.
  - La persona destinataria puede aceptar o rechazar una solicitud.
  - La API crea una relación de contacto aceptada solo después de la aceptación explícita.
  - El endpoint de envío de mensajes exige una relación aceptada; conocer el ID de otro miembro ya no basta para escribirle.
  - La bandeja omite conversaciones sin relación aceptada.
  - Bloquear a un miembro revoca la relación de contacto y cancela solicitudes pendientes en ambos sentidos; desbloquear no restaura el consentimiento anterior.
  - Se impide generar una solicitud duplicada si ya existe una solicitud pendiente en sentido inverso.
- **Implementación frontend (`src/features/messaging/MessagingPage.tsx`):**
  - La opción «Nuevo» permite seleccionar un miembro y solicitar permiso para conversar.
  - El compositor de mensajes permanece bloqueado hasta que la otra persona acepte.
  - Se muestran solicitudes recibidas con acciones Aceptar/Rechazar y solicitudes enviadas pendientes.
  - Se incorpora actualización manual del estado de solicitudes y conexiones.
- **Estilos:** controles de solicitudes añadidos a `src/styles/identity.css`, manteniendo la identidad carbón/borgoña.
- **Compatibilidad:** las conversaciones históricas sin registro de consentimiento aceptado dejan de mostrarse y no permiten nuevos mensajes. No se ha convertido automáticamente una conversación antigua en consentimiento vigente.
- **Datos:** se usan nuevas rutas privadas en Vercel Blob bajo `community/contact-requests/` y `community/connections/`. No se borraron registros históricos ni mensajes.
- **Seguridad residual:** el control de contacto no sustituye rate limiting, moderación operativa ni pruebas de abuso. Tampoco es una certificación de seguridad.
- **Validación final:** GitHub Actions run [51996870197](https://github.com/alcivarconsultoresec-lang/THE-CIRCLE/actions/runs/51996870197) terminó en **success**. La instalación limpia de dependencias y el paso **Compile and build** terminaron correctamente sobre el conjunto final del código. Vercel Preview deployment `dpl_FcUs6r5Txv5PGUwByDyNx7ZrHpoP` quedó **READY** en https://the-circle-community-jxb30wta5.vercel.app/, asociado al commit `de4bf4031bcea346dc85ac42573497a1554dd2c2`. No se declara recorrido E2E ni prueba de abuso aprobada.
- **Producción:** sin cambios. No se ha fusionado a `main`.


## Registro 019 — Almacenamiento externo S3-compatible para imágenes privadas

- **Fecha:** 26 de diciembre de 2026
- **Rama:** `ux/package-01-entry`
- **Alcance:** desacoplar los archivos multimedia del almacenamiento de registros JSON y habilitar un bucket S3-compatible (Cloudflare R2 o Backblaze B2) sin migración destructiva.
- **Estado de implementación:** adaptador incorporado en código; permanece desactivado hasta configurar credenciales en el entorno de Vercel.
- **Persistencia estructurada:** continúa en Vercel Blob. Este cambio no migra miembros, credenciales, publicaciones, mensajes ni índices.
- **Compatibilidad:** al activar S3, las lecturas prueban primero el bucket configurado y luego Vercel Blob para recuperar imágenes históricas; las nuevas imágenes se escriben en S3. Las eliminaciones intentan retirar el objeto de ambos almacenes.
- **Seguridad:** el bucket debe permanecer privado. La API conserva la autorización de sesión y la comprobación de acceso antes de entregar imágenes; las credenciales S3 solo se usan en servidor. No se generan URLs públicas ni se exponen claves al navegador.
- **Proveedores:** adaptador genérico S3 Signature V4, válido para endpoints compatibles. Para Cloudflare R2 usar endpoint `https://<ACCOUNT_ID>.r2.cloudflarestorage.com`, región `auto`; para Backblaze B2 usar el endpoint S3 y región asignados por B2.
- **Variables requeridas:** `THE_CIRCLE_S3_ENDPOINT`, `THE_CIRCLE_S3_BUCKET`, `THE_CIRCLE_S3_REGION`, `THE_CIRCLE_S3_ACCESS_KEY_ID`, `THE_CIRCLE_S3_SECRET_ACCESS_KEY`. Configuración parcial provoca error explícito; si no se define ninguna, se mantiene Vercel Blob.
- **Límites conocidos:** la carga sigue pasando por la función API y usa base64 en el cuerpo HTTP; todavía no es carga directa navegador-a-bucket. No se certifica capacidad para 500 miembros ni se declara una cuota global/por miembro. La comprobación de existencia previa de objetos nuevos en S3 no equivale a una reserva transaccional.
- **Validación de código:** GitHub Actions run [51999025364](https://github.com/alcivarconsultoresec-lang/THE-CIRCLE/actions/runs/51999025364) terminó en **success**. La instalación limpia, `node --check api/community.js`, `node --check api/_media-storage.js`, TypeScript y Vite build completaron correctamente.
- **Despliegue:** Vercel omitió la Preview porque el comando Ignored Build Step devolvió código 0; no se produjo una Preview activa ni se modificó producción.
- **Validación operativa pendiente:** prueba de subida, lectura, reemplazo y borrado contra un bucket real configurado. No se han creado buckets ni credenciales.


## Registro 020 — Gestión y eliminación de datos de cuenta

- **Fecha:** 26 de diciembre de 2026.
- **Rama:** `ux/package-01-entry`.
- **PR:** [#4 — Seguridad de mensajería y almacenamiento privado ampliable](https://github.com/alcivarconsultoresec-lang/THE-CIRCLE/pull/4).
- **Commit validado:** `db680f686d935a36a8086ac375446a62da383b5f`.
- **Objetivo:** cerrar la ausencia de una acción de eliminación de cuenta visible y reducir el riesgo de dejar datos asociados al usuario en colecciones que antes se recorrían con límites fijos.

### Implementación
- Se añadió a Perfil una sección específica para eliminar la cuenta, con confirmación escrita exacta (`ELIMINAR`) y estado de operación.
- La API ahora recorre las páginas de las colecciones de publicaciones, historias, mensajes, comentarios, reacciones, denuncias creadas por la cuenta, conexiones, solicitudes de contacto, tokens de recuperación y solicitudes de partners.
- Elimina los medios vinculados a publicaciones e historias propias y el avatar.
- Los borrados se verifican mediante resultados individuales; si hay fallos, la cuenta se conserva para permitir reintentar.
- El cierre final contempla el reintento cuando la credencial ya se haya borrado parcialmente.
- Al completarse la operación, se invalida la sesión y se vuelve a la pantalla de acceso.

### Validación y límites
- GitHub Actions run [51999755485](https://github.com/alcivarconsultoresec-lang/THE-CIRCLE/actions/runs/51999755485) terminó en **success**. Instalación limpia, comprobación sintáctica de API, TypeScript y Vite build completaron correctamente.
- No se ejecutó una eliminación destructiva real ni una prueba E2E con cuentas. No se alteraron datos de miembros.
- El proceso lee las colecciones paginadas antes de calcular los registros asociados; el consumo de memoria/tiempo con volúmenes elevados no ha sido medido. No se certifica todavía para cargas masivas.
- La eliminación no constituye por sí sola una certificación legal de retención/copia de seguridad ni cubre posibles copias externas del proveedor.
- **Producción:** sin cambios. PR #4 sigue abierto y sin fusionar. No se declara este paquete desplegado ni listo para apertura pública.


## Registro 021 — Fusión del paquete de privacidad y bloqueo de publicación

- **Fecha:** 26 de diciembre de 2026.
- **PR fusionado:** [#4 — Seguridad de mensajería y almacenamiento privado ampliable](https://github.com/alcivarconsultoresec-lang/THE-CIRCLE/pull/4).
- **Commit de fusión:** `db3ff103363d271219eba781a6ccaa68de396ec4`.
- **Rama origen:** `ux/package-01-entry`.
- **Destino:** `main`.

### Resultado
- GitHub confirmó que el PR #4 fue fusionado y cerrado.
- La rama principal incorpora el control de consentimiento previo para mensajería, el adaptador de almacenamiento de medios S3-compatible y el flujo de eliminación de cuenta documentado en el Registro 020.
- La compilación de la rama antes de fusionar fue aprobada en GitHub Actions: instalación limpia, comprobaciones de API, TypeScript y Vite build.

### Estado de publicación
- **No se certifica despliegue de producción del commit de fusión.**
- La creación manual del despliegue en Vercel fue rechazada con HTTP 402: se alcanzó el límite gratuito diario `api-deployments-free-per-day`; Vercel indica reintentar después de 24 horas.
- No se cambió el plan ni la configuración de facturación. El último despliegue de producción observado corresponde al commit anterior `c8c5026f968e71fba9a867641decf36677c47ed5`.
- Por tanto, GitHub está actualizado, pero la publicación de esta versión en el dominio de producción queda bloqueada por la cuota de Vercel.

### Condiciones todavía no certificadas
- No se ha conectado un bucket R2/B2 real ni probado operaciones de medios con proveedor externo.
- No se ejecutaron pruebas E2E destructivas de eliminación de cuenta ni pruebas de carga.
- La fusión no equivale a autorización para abrir el registro público ni certifica capacidad para 500 miembros.



## Registro 022 — Publicación del paquete de privacidad en producción

- **Fecha:** 26 de diciembre de 2026.
- **Proyecto Vercel:** `the-circle-community`.
- **Rama:** `main`.
- **Commit publicado:** `7c32a7894c60b2ae10b3e6db4b8c7f66119b03fd`.
- **Despliegue:** `dpl_AhEG5W2XR8REykwPNTkRpykbRijb`.
- **URL de despliegue:** https://the-circle-community-6lgd2m8e0.vercel.app
- **Dominio de producción asignado:** https://the-circle-community.vercel.app

### Resultado de publicación
- Vercel aceptó la creación del despliegue de producción después del rechazo previo por cuota diaria.
- El despliegue terminó en estado **READY** y Vercel asignó el dominio principal `the-circle-community.vercel.app`.
- La referencia Git reportada por Vercel es `main`, con SHA exacto `7c32a7894c60b2ae10b3e6db4b8c7f66119b03fd`. Este commit contiene la fusión del PR #4 y la actualización documental del Registro 021.
- La lista de despliegues de producción confirma el nuevo despliegue READY por encima de los despliegues anteriores del commit `c8c5026f968e71fba9a867641decf36677c47ed5`.

### Validación de compilación
Los eventos del build de Vercel confirman:
- Ejecución de `node --check api/community.js`.
- Ejecución de `node --check api/_media-storage.js`.
- Ejecución de `tsc -b`.
- Ejecución de `vite build` con Vite 8.4.5.
- Transformación de 2.252 módulos y compilación final correcta (`✓ built in 945ms`).
- Vercel informó `Build Completed in /vercel/output [4s]` y el despliegue alcanzó READY.

### Alcance funcional incluido
La versión desplegada incorpora:
- Solicitudes de contacto y aceptación explícita antes de habilitar mensajes privados.
- Revocación de la relación de contacto al bloquear; desbloquear no restaura el consentimiento.
- Adaptador S3-compatible para almacenar nuevas imágenes y avatares en un bucket privado cuando se configuren las variables de entorno.
- Compatibilidad de lectura con medios históricos en Vercel Blob.
- Flujo visible de eliminación de cuenta y recorrido paginado de los datos asociados.

### Límites que siguen abiertos
- La asignación READY confirma despliegue y compilación, no pruebas E2E del producto.
- No se ha creado ni conectado un bucket Cloudflare R2 o Backblaze B2; las cinco variables S3 siguen pendientes de configuración.
- No se han ejecutado pruebas reales de carga, lectura y borrado contra un bucket externo.
- No se ha ejecutado una eliminación destructiva de cuenta en producción.
- No hay certificación de capacidad para 500 miembros, cuotas por usuario, pruebas de concurrencia ni pentest.
- No se certifica todavía que todos los flujos de usuario estén correctos en navegador móvil y escritorio.

### Conclusión
**El paquete de privacidad está publicado en el dominio de producción.** El bloqueo de cuota de Vercel quedó superado para este despliegue. La publicación no equivale a autorización para abrir el registro al público ni a certificación de capacidad para 500 miembros. Mantener la apertura pública controlada hasta completar pruebas operativas de consentimiento, medios, eliminación y abuso.



## Registro 023 — Evaluación de Neon y selección de almacenamiento externo

- **Fecha:** 27 de diciembre de 2026.
- **Proyecto Neon:** `my-neon-project` (`small-moon-93042186`).
- **Organización:** `org-odd-dawn-38082876`.
- **Región:** `aws-sa-east-1`.
- **Rama examinada:** `production` (`br-raspy-king-b6dz93a2`).
- **Estado de la rama:** `ready`.
- **Base de datos:** `neondb`, PostgreSQL 18.
- **Método:** inspección de solo lectura mediante el conector Neon. No se ejecutaron escrituras, DDL, migraciones ni borrados.

### 1. Resultado de la inspección

- El proyecto y la rama solicitados existen y están accesibles.
- La base de datos contiene nueve tablas, todas en el esquema `neon_auth`: `account`, `invitation`, `jwks`, `member`, `organization`, `project_config`, `session`, `user` y `verification`.
- No se encontraron tablas propias de THE CIRCLE en la base examinada.
- Los contadores de uso reportados para la rama recién creada estaban en cero en el momento de la inspección.
- **Interpretación:** esta instancia no contiene todavía la persistencia comunitaria de THE CIRCLE; no se debe conectar la aplicación de producción ni asumir que aquí están sus cuentas, perfiles o publicaciones.

### 2. Compatibilidad de Neon Object Storage

- Se comprobó la disponibilidad de Neon Object Storage para este proyecto.
- **Resultado:** no está disponible en la región `aws-sa-east-1`. La plataforma informa que Object Storage está habilitado en `aws-us-east-2`, `aws-us-east-1`, `aws-eu-central-1` y `aws-ap-southeast-1`.
- No se creó ningún bucket ni se cambió la región o configuración del proyecto.
- La región actual de Neon se mantiene para PostgreSQL; no se recomienda recrear o migrar el proyecto solo para habilitar el almacenamiento de objetos.

### 3. Decisión arquitectónica

- Mantener Vercel como hosting de la aplicación.
- Mantener Neon PostgreSQL como candidato para persistencia relacional, sujeto a diseñar y probar el esquema de THE CIRCLE antes de conectar producción.
- Utilizar **Cloudflare R2** como proveedor externo de objetos para nuevas fotografías, avatares y archivos.
- Conservar el almacenamiento histórico de Vercel Blob sin borrar ni alterar objetos; la lectura de medios históricos debe seguir siendo compatible durante una transición gradual.
- No migrar datos ni modificar variables de entorno hasta disponer de bucket, credenciales, esquema validado y pruebas de lectura/escritura/borrado en entorno controlado.

### 4. Estado y límites

- **Confirmado:** acceso a Neon, proyecto/región/rama, estructura actual de tablas y restricción regional de Neon Object Storage.
- **No realizado:** creación de bucket R2, generación/configuración de credenciales S3, configuración de variables en Vercel, migración de datos, integración de la aplicación y pruebas E2E.
- **No certificado:** recuperación del inicio de sesión de producción, capacidad para 500 miembros, cuotas de almacenamiento por usuario ni funcionamiento de medios en proveedor externo.
- **Seguridad:** no se copiaron ni expusieron secretos, contraseñas o cadenas de conexión.

### Conclusión

Neon está conectado y disponible para evaluación como base PostgreSQL, pero la rama inspeccionada solo contiene las tablas de autenticación de Neon y no los datos comunitarios de THE CIRCLE. Neon Object Storage no es compatible con la región actual. La ruta recomendada es Neon para datos relacionales y Cloudflare R2 para archivos, manteniendo intacto Vercel Blob histórico hasta validar la transición.


## Registro 024 — Sustitución del almacenamiento comunitario por Neon

- **Fecha:** 27 de diciembre de 2026.
- **Repositorio/rama:** `alcivarconsultoresec-lang/THE-CIRCLE`, `main`.
- **Proyecto Vercel:** `the-circle-community`.
- **Proyecto Neon:** `small-moon-93042186`, rama `production` (`br-raspy-king-b6dz93a2`).

### Diagnóstico
- `api/community.js` dependía de Vercel Blob para credenciales, índices de correo, perfiles, publicaciones, comentarios, reacciones, mensajes, historias, denuncias y demás registros comunitarios.
- Los errores observados en 24 horas incluían lecturas privadas fallidas y respuestas 403 de Blob. Por tanto, el fallo no era un problema aislado de contraseña.
- La cuenta anterior y los registros de prueba no se migraron. La nueva base comunitaria comienza vacía, de acuerdo con la indicación de que los registros eran de ensayo.

### Implementación
- Se creó el rol PostgreSQL `circle_app` con acceso de lectura/escritura limitado al esquema `public`.
- Se creó `public.community_records`, con `pathname` como clave primaria y `payload` como texto cifrado.
- Se configuró la variable sensible `DATABASE_URL` en Vercel para producción, preview y desarrollo. El valor no se guardó en GitHub ni en la bitácora.
- Se añadió `api/_community-storage.js`, un adaptador basado en `@neondatabase/serverless` que implementa lectura, listado paginado, escritura con y sin sobrescritura y borrado.
- `api/community.js` utiliza ahora ese adaptador en lugar de importar operaciones de registros directamente desde `@vercel/blob`.
- Se mantiene el cifrado AES-256-GCM de los registros y las rutas JSON existentes; el frontend no se modificó.

### Validaciones realizadas
- La cuenta PostgreSQL de aplicación ejecutó correctamente una prueba SQL de INSERT, SELECT y DELETE sobre `community_records`; el registro temporal de prueba quedó eliminado.
- Vercel instaló la nueva dependencia y completó `node --check` de la API y del adaptador, TypeScript y `vite build`.
- **Despliegue de producción READY:** [`dpl_2dvNV8FYYeAVy8B3WnyUijKxRvbU`](https://vercel.com/alcivarconsultoresec-1425s-projects/the-circle-community/2dvNV8FYYeAVy8B3WnyUijKxRvbU), commit `d60df2dc3fe175b0e6e46e4d53a02fb8a8e39032`. El dominio `https://the-circle-community.vercel.app` quedó asignado al despliegue.
- Una petición GET sin sesión a `/api/community?action=me` devolvió el 401 esperado con el mensaje de inicio de sesión; esto confirma que la función responde, pero no equivale a una prueba de registro/login.
- Se cancelaron cuatro despliegues intermedios redundantes; el despliegue final quedó READY.

### Límites y estado real
- **Autenticación:** el código ya lee y escribe registros comunitarios en Neon. Falta una prueba de extremo a extremo de registro, inicio de sesión y persistencia de cookie con una cuenta nueva. Como no se migraron las cuentas de prueba de Blob, el usuario debe crear una cuenta nueva en el sitio; la contraseña antigua no estará en Neon.
- **Imágenes y avatares:** siguen usando el adaptador separado `api/_media-storage.js`. Sin un proveedor S3 configurado, continúa dependiendo de Vercel Blob. La migración de registros no resuelve todavía la suspensión de operaciones multimedia de Blob.
- **Apertura pública:** no certificar todavía. Antes hay que probar registro/login y resolver el almacenamiento multimedia.
- **Integridad:** no se borraron tablas, registros históricos ni objetos Blob; no se rotaron las claves existentes de cifrado o sesión.


## Registro 025 — Migración de imágenes a Neon y control de cuota

- **Fecha:** 27 de diciembre de 2026.
- **Rama:** `main`.
- **Proyecto Vercel:** `the-circle-community`.
- **Proyecto Neon:** `small-moon-93042186`, rama `production`.
- **Commit publicado:** `e592180c95ee6cc95dceff4fec365bec5fcd8fe6`.
- **Despliegue:** [`dpl_J7fbKkVvznWWvKaQfGpd9ybm4YX4`](https://vercel.com/alcivarconsultoresec-1425s-projects/the-circle-community/J7fbKkVvznWWvKaQfGpd9ybm4YX4), estado **READY**.
- **Dominio de producción:** https://the-circle-community.vercel.app

### Diagnóstico
- El intento de publicación que reportó el propietario incluía texto y fotografía.
- La ruta de publicaciones llamaba a `storeMedia`; sin configuración S3, el adaptador anterior escribía en Vercel Blob, suspendido.
- Los avatares e historias también utilizaban el mismo adaptador multimedia.
- Neon Object Storage no está disponible en la región `aws-sa-east-1` del proyecto existente. No se cambió la región ni se creó otro proyecto.

### Implementación
- Se creó `public.community_media` en Neon, separada de `public.community_records`.
- Se concedieron permisos de lectura, escritura, actualización y borrado al rol de aplicación `circle_app`.
- El adaptador `api/_media-storage.js` ahora escribe, lee y elimina medios en Neon por defecto. S3-compatible sigue siendo una opción si se configura expresamente.
- Vercel Blob queda solo como fallback de lectura histórica; sus errores de suspensión ya no bloquean la lectura de archivos nuevos ni el borrado de medios guardados en Neon.
- Se estableció un máximo agregado de **512 MiB de payload base64** para la tabla multimedia. Una función PostgreSQL con bloqueo transaccional serializa las reservas de espacio y evita que cargas simultáneas sobrepasen el límite definido.
- Las imágenes de publicaciones e historias se optimizan en el navegador a un objetivo de 450 KiB; los avatares, a 350 KiB. Se conserva el límite de servidor de 1,5 MB por archivo como protección adicional.
- El límite lógico de la rama Neon es 1 GiB. El tope multimedia de 512 MiB deja margen para los registros comunitarios, índices y sobrecarga de PostgreSQL. No equivale a almacenamiento ilimitado ni certifica capacidad para cualquier volumen de fotografías.

### Validaciones
- El rol `circle_app` ejecutó pruebas de INSERT, SELECT, sobrescritura y DELETE en `community_media`; los registros temporales fueron eliminados.
- Se probó la función PostgreSQL de reserva de espacio y sobrescritura con resultado satisfactorio.
- Vercel ejecutó `node --check` para las APIs y adaptadores, TypeScript y `vite build`; la compilación terminó correctamente.
- El despliegue de producción alcanzó **READY** y recibió el alias `the-circle-community.vercel.app`.

### Límites pendientes
- No se ha completado todavía una prueba E2E con una fotografía real desde una sesión de miembro: carga desde navegador, guardado, lectura de vuelta en el feed y borrado. La prueba SQL verifica la persistencia y permisos, no el recorrido completo HTTP.
- No se certificó una prueba de carga de 500 miembros ni el rendimiento de imágenes bajo concurrencia real.
- Los archivos históricos que solo existan en Vercel Blob pueden seguir inaccesibles mientras el proveedor mantenga la suspensión; no se ha intentado migrarlos ni borrarlos.
- La cuota de 512 MiB es compartida por fotografías, historias y avatares; cuando se alcance, nuevas cargas serán rechazadas con un mensaje explícito. Los registros de texto seguirán almacenándose en Neon.


## Registro 026 — THE CIRCLE NEWS, banner de comunidad y espacios comerciales

- **Fecha:** 27 de diciembre de 2026.
- **Repositorio/rama:** `alcivarconsultoresec-lang/THE-CIRCLE`, `main`.
- **Proyecto Vercel:** `the-circle-community`.
- **Commit de producción:** `5587c3e67fa811976cab787287bef4803f6b4b49`.
- **Despliegue:** `dpl_5uspsH7kn1pUT4ahFUa1N8sK8XkV`, estado **READY**.
- **URL de despliegue:** https://the-circle-community-hmtyjj8f4.vercel.app

### Implementación
- Se incorporó la sección **Noticias** a la navegación principal de miembros, separada de **Editorial**, que conserva su función educativa.
- Se creó `src/features/news/NewsPage.tsx` con portada, noticia destacada, índice de novedades y lectura individual.
- Se añadieron cuatro contenidos iniciales propios: presentación de la comunidad, convivencia, privacidad y participación.
- Se añadió un banner independiente en la portada de Comunidad, enlazado a THE CIRCLE NEWS. El encabezado existente se conservó.
- Se añadió un pie comercial con dos espacios identificados: espacio publicitario y partner destacado.
- Se añadieron estilos responsive para móvil y escritorio en `src/app/rebuild.css`.

### Validaciones
- Vercel reportó el despliegue de producción como **READY** para el commit indicado.
- La página de despliegue respondió HTTP 200.
- Se descargó el bundle JavaScript publicado y se confirmó la presencia de las cadenas de THE CIRCLE NEWS, el banner y los espacios comerciales.

### Alcance y límites
- Los cuatro artículos iniciales están definidos en el frontend. **Todavía no existe un CMS ni un panel para crear, editar, programar o retirar noticias**; no afirmar que la redacción pueda administrarlas dinámicamente.
- Los dos espacios comerciales son marcadores visuales. **No hay anunciantes conectados, sistema de campañas, segmentación, métricas ni inserción automática de publicidad**.
- La validación confirma compilación y publicación del bundle, pero no sustituye una prueba visual completa dentro de una sesión autenticada en móvil y escritorio.


## Registro 027 — Corrección de experiencia: widget animado de noticias y pie integrado

- **Fecha:** 27 de diciembre de 2026.
- **Rama:** `main`.
- **Commit funcional:** `b238a6a492a9a58d2ebb5d24081aaa436fdcb993`.
- **Despliegue de producción:** `dpl_6pyHARYdQyZTgx9jxgzw3tBUDwu2`, estado **READY**.
- **Dominio:** https://the-circle-community.vercel.app

### Corrección de concepto
Se retiró el falso banner que era únicamente una caja con texto y botón. Se sustituyó por un widget editorial integrado en la portada de Comunidad.

### Implementación
- Widget visual de noticias a ancho completo, con fotografía de fondo, superposición editorial, titular, extracto y transición animada.
- Rotación automática entre cuatro novedades, indicador de progreso y controles manuales anterior/siguiente.
- La activación del widget abre la sección de noticias; no es solo un enlace de texto.
- Se eliminó la composición del pie basada en tarjetas/cajas publicitarias. Se sustituyó por una franja de patrocinio sin contenedores, integrada mediante tipografía, separadores y espacio visual.
- Se añadieron adaptaciones para móvil y escritorio y respeto por `prefers-reduced-motion`.

### Validación
- Despliegue de producción **READY**.
- Dominio principal responde HTTP 200.
- Bundle publicado inspeccionado: contiene el widget, textos editoriales y estructura del pie nuevo.

### Alcance
- El widget utiliza las cuatro noticias definidas actualmente en frontend; el panel de administración/CMS editorial sigue sin implementarse.
- La franja inferior es una ubicación visual preparada para partners; no está conectada a campañas, anunciantes ni analítica comercial.
- La validación técnica del bundle no sustituye la revisión visual real en dispositivos autenticados.


## Registro 028 — Continuidad del rediseño editorial e Image Studio en rama de pruebas

- **Fecha:** 27 de diciembre de 2026.
- **Rama de trabajo:** `feat/image-generation-comfyui`.
- **Commit de referencia previo:** `4cff5292de8b62eb76e56f58e3e9b1ad9c48bb2a`.
- **PR:** #8, abierto en draft; no fusionado.
- **Preview registrado:** https://the-circle-community-lt5yukby8.vercel.app
- **Ruta de revisión editorial:** https://the-circle-community-lt5yukby8.vercel.app/miembros/comunidad

### Trabajo ya presente en esta rama
- Rediseño de Editorial con dirección de revista adulta «Después de la medianoche», sin una segunda cabecera dentro del shell global.
- Seis relatos iniciales: encuentros, fantasías, swinging, voyeurismo, fetichismos y nudismo.
- Estilos `.tc-live-*` con composición nocturna y responsive.
- Image Studio privado conectado conceptualmente a ComfyUI/RunPod; no genera todavía sin credenciales, endpoint y workflow/modelo autorizados.
- El preview READY existente corresponde al commit `4cff529`; no asumir que refleja commits posteriores.

### Criterio de continuidad
- Trabajar sobre esta rama y no sobre `ux/newsroom-fullbleed-2026-12-27` para continuar el rediseño editorial que está en el PR #8.
- No fusionar el PR ni modificar `main` sin autorización expresa.
- En esta fase priorizar la voz editorial adulta, directa y sexualmente franca; evitar lenguaje de biblioteca educativa, bienestar o institución.
- No cambiar imágenes ni recursos visuales todavía. El usuario quiere revisar primero la nueva línea textual.
- Mantener separados el rediseño editorial y el Image Studio: no declarar habilitada la generación real de imágenes.

### Límites de evidencia
- El despliegue READY citado es anterior a los cambios de texto de este ciclo.
- No consta revisión visual completa en navegador real ni aceptación del propietario.


## Registro 029 — Reescritura de textos editoriales para revisión

- **Fecha:** 27 de diciembre de 2026.
- **Rama:** `feat/image-generation-comfyui`.
- **Cambios:**
  - `src/features/editorial/editorialContent.ts`: reescritos los seis relatos con voz adulta más directa, situaciones concretas y vocabulario de encuentros, fiestas swinger, tríos, fantasías, fetiches y nudismo.
  - `src/features/editorial/EditorialPage.tsx`: ajustados el texto de portada, el encabezado de la grilla, el rótulo de la portada destacada y el pie para eliminar el tono institucional y acercar la página a una revista adulta.
- **Commits:** `694ade9` (relatos) y `a8ffab4` (microcopy y portada editorial).
- **Recursos visuales:** sin cambios; imágenes, estilos y layout se conservaron.
- **Backend, autenticación, feed y almacenamiento:** sin cambios.
- **Validación:** cambios confirmados en GitHub. Aún no se ha ejecutado build ni se ha generado un preview nuevo. El preview de `4cff529` es anterior y no debe utilizarse como validación de estos textos.
- **Estado:** textos implementados; revisión visual pendiente. No fusionar ni desplegar a producción.


## Registro 030 — Reorientación de la línea editorial adulta

- **Fecha:** 27 de diciembre de 2026.
- **Rama:** `feat/image-generation-comfyui`.
- **Base de trabajo:** HEAD previo de la rama, sin integrar ni modificar `main`.
- **Archivos modificados:**
  - `src/features/editorial/editorialContent.ts`: reescritos los seis contenidos como relatos/confesiones de ficción adulta, con situaciones concretas sobre fiestas liberales, tríos, swinging, voyeurismo, fetiches y nudismo. Se eliminaron explicaciones de tipo educativo y cierres genéricos; ahora cada pieza termina con una invitación a participar o contar una experiencia.
  - `src/features/editorial/EditorialPage.tsx`: portada y microcopy reorientados a sexo, fiestas, orgías, fantasías, encuentros y conversación directa. Se eliminó el tono de archivo/biblioteca y se incorporó el rótulo editorial «Lo que se está hablando» como señal de actualidad, sin afirmar que exista un stream en tiempo real.
- **Criterio respetado:** etapa de texto/contenido; imágenes, estilos, backend, autenticación, feed, almacenamiento y datos de miembros permanecen intactos.
- **Validación:** cambios escritos en GitHub sobre la rama indicada. No se ejecutó build local ni se generó despliegue; por tanto, compilación, renderizado y revisión visual quedan sin certificar.
- **Estado:** copy actualizado; preview anterior no representa estos cambios. No fusionar PR #8 ni modificar producción.


## Registro 031 — Preview estático de Editorial fuera de Vercel

- **Fecha:** 27 de diciembre de 2026.
- **Rama:** `feat/image-generation-comfyui`.
- **Base:** `300a86a83fb75f90a32d5bdf4d3b1460862ef513`.
- **Motivo:** permitir revisar visualmente Editorial desde móvil sin depender de Vercel ni de GitHub Actions.
- **Implementación:** se añade un modo de preview de solo lectura activado por `?preview=editorial`, que monta el componente real `EditorialPage` con los estilos de la aplicación y evita el requisito de sesión/API para esta vista. El modo normal de THE CIRCLE no cambia.
- **Publicación prevista:** Render Static Site conectado exclusivamente a `feat/image-generation-comfyui`; build `npm ci && npm run build`; artefacto `dist`. No se modifica `main`, no se fusiona el PR y no se toca ningún dato ni backend.
- **Límite funcional:** este enlace es una vista de revisión de la Editorial real; registro, autenticación, feed y operaciones que dependen de `/api/community` no se ejecutan en un hosting estático. El sitio de aplicación normal conserva su flujo original.
- **Verificación:** la compilación y la respuesta HTTP del sitio se registrarán después de que Render termine el build. No se declara todavía un resultado de build ni una validación visual.


## Registro 032 — Bloqueo de publicación alternativa

- **Fecha:** 27 de diciembre de 2026.
- **Rama:** `feat/image-generation-comfyui`.
- **Último cambio de código:** `e85258c56b3eb995a91ab3105894d5065fb9928b` (modo de vista previa editorial).
- **Intento de publicación:** creación de Render Static Site conectada a esta rama, con `npm ci && npm run build` y salida `dist`.
- **Resultado:** Render rechazó la operación con HTTP 402 y código `billing_suspended`. No se creó un servicio ni un URL.
- **Alternativa comprobada:** el repositorio tiene GitHub Pages habilitado a nivel de metadatos, pero las herramientas disponibles en esta sesión no permiten consultar/cambiar la fuente de publicación de Pages. El URL histórico tampoco pudo validarse desde el navegador de comprobación.
- **Build:** no ejecutado. El entorno local no pudo resolver `github.com` al intentar clonar el repositorio, por lo que no fue posible descargar dependencias ni ejecutar `npm ci` / `npm run build`.
- **Integridad:** no se modificó `main`, no se fusionó PR #8 y no se alteraron datos. No se declara compilación, publicación ni prueba visual completadas.
- **Conclusión:** el modo de preview quedó incorporado en la rama, pero la entrega navegable sigue bloqueada por disponibilidad de hosting/build. No se debe presentar el preview Vercel antiguo ni la página GitHub del código como resultado.


## Registro 033 — Gestión de publicaciones y benchmark de comunidades maduras

- **Fecha:** 28 de diciembre de 2026.
- **Rama:** `feat/image-generation-comfyui`.
- **Alcance implementado:**
  - La interfaz activa `src/app/CommunityShell.tsx` incorpora acciones Editar y Eliminar únicamente en publicaciones del miembro autenticado.
  - Edición inline de texto y categoría; permite conservar, retirar o reemplazar la imagen adjunta.
  - Confirmación antes de eliminar. La eliminación retira comentarios y reacciones asociados y elimina el registro de publicación; la imagen se elimina del almacenamiento cuando el proveedor responde correctamente.
  - API `post-update` valida autoría en servidor y registra `editedAt`; API `post-delete` valida autoría y limpia registros asociados. No se confía en la visibilidad del botón como control de acceso.
  - Estilos adaptables para el formulario de edición.
- **Archivos:** `api/community.js`, `src/app/CommunityShell.tsx`, `src/app/rebuild.css`. La página antigua `src/pages/MembersPage.tsx` se restauró porque no es la experiencia activa.
- **Benchmark de producto — fuentes oficiales consultadas:**
  - FetLife separa Following, For You y Events; permite filtrar actividad y mantiene cada comunidad en su propio feed: https://fetlife.com/help/what-are-the-tabs-in-my-activity-feed
  - Las comunidades de FetLife tienen orden Popular / Hot / Newest y filtros por tipo de contenido: https://fetlife.com/help/how-do-communities-work
  - FetLife distingue grupos abiertos y cerrados, con aprobación de acceso y visibilidad diferenciada de miembros y conversaciones: https://fetlife.com/help/what-are-the-main-differences-between-a-closed-group-and-a-public-group
  - FetLife diferencia silenciar de bloquear: silenciar filtra contenido sin cortar el vínculo; bloquear limita el contacto en ambos sentidos: https://fetlife.com/help/what-s-the-difference-between-muting-and-blocking
  - AdultFriendFinder documenta blogs editables, ocultables y eliminables, además de grupos con anfitrión, moderadores y permisos de publicación: https://help.adultfriendfinder.com/knowledgebase/creating-a-blog/ y https://adultfriendfinder.com/community/help
- **Brecha de producto identificada:** THE CIRCLE ya tiene feed general, categorías, perfiles, contactos, historias, mensajería y denuncias; las categorías temáticas actuales no equivalen todavía a comunidades/grupos persistentes con miembros, privacidad, responsables y reglas propias. Tampoco existe aún un feed Following / For You / Events, ordenación Popular / Hot / Newest, ni silenciamiento independiente del bloqueo.
- **Prioridad recomendada:** primero verificar en navegador las operaciones de edición/eliminación; después diseñar grupos temáticos reales, privacidad por publicación y silenciar contenido/personas. Mantener noticias externas y Editorial propias fuera del feed social.
- **Validación:** build de producción del paquete activo en curso al momento del registro. La compilación anterior corresponde a un commit intermedio que todavía no contenía la UI activa final; no usarla como evidencia de entrega. No se declara aún verificación de operaciones con cuentas reales.


## Registro 034 — Comunidades temáticas persistentes

- **Fecha:** 28 de diciembre de 2026.
- **Rama:** `feat/image-generation-comfyui`.
- **Objetivo:** pasar de categorías que solo filtran el feed general a comunidades persistentes con identidad, reglas, membresía y conversaciones separadas.
- **Implementación:**
  - Nuevo apartado **Grupos** en la navegación de escritorio y móvil.
  - Creación de comunidades con nombre, descripción, reglas y modalidad de ingreso abierto o con aprobación.
  - Rol de responsable creador; la persona responsable y futuros moderadores pueden revisar solicitudes de ingreso.
  - Solicitudes de ingreso, aprobación/rechazo y salida voluntaria de miembros. El responsable no puede abandonar el grupo sin transferir previamente la responsabilidad.
  - Feed de publicaciones propio por grupo. Las publicaciones de grupos no se mezclan con el feed general.
  - Los grupos exigen membresía activa para consultar publicaciones y medios; el servidor aplica la autorización, no solo la interfaz.
  - Límite de cinco comunidades activas creadas por miembro durante la primera etapa.
- **Persistencia:** registros cifrados bajo `community/groups/`, `community/group-members/` y `community/group-requests/`, utilizando el adaptador de almacenamiento comunitario existente.
- **Archivos:** `api/community.js`, `src/app/CommunityShell.tsx`, `src/features/groups/CommunityGroupsPage.tsx`, `src/app/rebuild.css`.
- **Alcance actual:** primera versión funcional de grupos y conversaciones de texto. La gestión de roles de moderador, transferencia de propiedad, invitaciones por enlace, denuncias específicas de grupo, adjuntos multimedia dentro del grupo y herramientas avanzadas de descubrimiento quedan fuera de este paquete.
- **Validación:** implementación escrita en la rama. No declarar build, despliegue ni prueba de sesión real hasta completar las verificaciones técnicas correspondientes.


## Registro 002 — Orden operativo, ramas y URLs de publicación

- **Fecha:** 28 de diciembre de 2026.
- **Repositorio y rama examinados:** `alcivarconsultoresec-lang/THE-CIRCLE`, rama `feat/image-generation-comfyui`.
- **Commit de código desplegado al iniciar esta auditoría:** `50b01132de4b52457a02ea97d58efbb336a57d35`.
- **Alcance:** inventario de ramas, comparación contra `main`, metadatos de Vercel, dominios y respuesta HTTP de las URLs públicas.
- **Límite:** esta revisión verificó respuestas HTTP y configuración; no equivale a una navegación visual completa ni a pruebas funcionales autenticadas.

### Evidencia comprobada

1. GitHub confirma `main` como rama predeterminada. Se encontraron 8 ramas en total: `main`, `feat/image-generation-comfyui`, `deploy/render-preview-2026-12-27`, `editorial-adulto-2026-12-27`, `fix/storage-guardrails`, `ux/community-first`, `ux/newsroom-fullbleed-2026-12-27` y `ux/package-01-entry`.
2. La rama `feat/image-generation-comfyui` contiene el despliegue más reciente observado, pero no es la rama predeterminada. El despliegue de producción estaba en estado `READY`, con commit `50b01132de4b52457a02ea97d58efbb336a57d35`.
3. La comparación de ramas contra `main` mostró trabajo divergente:
   - `feat/image-generation-comfyui`: 71 commits por delante y 1 por detrás en la comparación previa a esta actualización documental; 21 archivos distintos.
   - `deploy/render-preview-2026-12-27`: 20 por delante y 2 por detrás; 11 archivos distintos.
   - `editorial-adulto-2026-12-27`: 18 por delante y 1 por detrás; 12 archivos distintos.
   - `fix/storage-guardrails`: 1 por delante y 294 por detrás; 1 archivo distinto.
   - `ux/community-first`: 286 por detrás, sin commits exclusivos en esa comparación.
   - `ux/newsroom-fullbleed-2026-12-27`: 33 por delante y 2 por detrás; 14 archivos distintos.
   - `ux/package-01-entry`: 10 por delante y 35 por detrás; 4 archivos distintos.
4. Estos resultados demuestran que no es seguro borrar en bloque las ramas históricas: varias contienen cambios únicos no integrados en `main`. `ux/community-first` aparece sin commits exclusivos en la comparación realizada, pero no se elimina automáticamente.
5. La URL estable `https://the-circle-community.vercel.app/` respondió HTTP 200. También respondieron HTTP 200 el despliegue de producción `https://the-circle-community-mgn1wd9zr.vercel.app/` y el alias de equipo consultado. La URL estable y el deployment más reciente entregaron el mismo HTML en la comprobación.
6. La API de Vercel informó un único dominio verificado asociado al proyecto: `the-circle-community.vercel.app`. Los metadatos del deployment mostraron además alias generados de Vercel; no deben confundirse con dominios oficiales independientes.
7. La API devolvió `live: false` en los metadatos del proyecto, mientras el deployment de producción figuraba `READY` y las URLs comprobadas respondían HTTP 200. Se registra la discrepancia sin inferir caída del sitio.
8. La documentación previa describía `ux/package-01-entry` como rama activa y una política de builds específica para esa rama. Esa descripción no coincide con el estado observado: el deployment reciente provino de `feat/image-generation-comfyui`. La configuración de Ignored Build Step debe verificarse directamente antes de volver a afirmar que esa política está activa.

### Decisiones de control

- URL pública única para compartir: **https://the-circle-community.vercel.app/**.
- Las URLs con sufijos aleatorios de despliegue quedan como referencias técnicas internas; no distribuirlas.
- Rama predeterminada de GitHub: `main`. Rama de trabajo que contiene el despliegue más reciente observado: `feat/image-generation-comfyui`.
- No fusionar automáticamente la rama activa a `main`: primero revisar diferencias y probar el producto.
- No borrar ramas, despliegues, dominios ni datos persistentes durante esta auditoría.
- El README se actualizó para retirar la afirmación incorrecta de que solo existía la rama `main`, fijar la URL estable y documentar las reglas de control.
- Las ramas divergentes quedan clasificadas como pendientes de revisión; su contenido único debe preservarse hasta una decisión informada.

### Pendientes de verificación técnica

- Inspeccionar la configuración real de producción y la política de Ignored Build Step.
- Determinar por qué Vercel reporta `live: false` en el objeto del proyecto mientras responde HTTP 200.
- Revisar los cambios únicos de cada rama antes de decidir integración, archivo o eliminación.
- Confirmar si la URL estable está asignada al deployment correcto después de la siguiente liberación aprobada.


## Registro 035 — Corrección editorial previa a apertura

- **Fecha:** 30 de diciembre de 2026.
- **Rama de trabajo:** `fix/launch-readiness-editorial-2026-12-30`.
- **Base:** `67ade602f7b0fe52c2ffc46931ee50a043fa7ced` (rama `feat/image-generation-comfyui`).
- **Cambios aplicados:**
  - La quinta pieza editorial, `texturas-y-rituales`, deja de depender de una URL externa de Pexels y utiliza `/assets/editorial/fetichismos-editorial.webp`, recurso local ya presente en el repositorio.
  - Los seis relatos identifican explícitamente su autoría como **«Relato ficticio · THE CIRCLE»** y su etiqueta como **«Ficción adulta»**. Esto evita que textos creados para poblar la editorial se interpreten como testimonios de miembros reales.
- **Archivos modificados:** `src/features/editorial/editorialContent.ts`.
- **Verificación de fuente:** el recurso local de la quinta pieza existe en `public/assets/editorial/fetichismos-editorial.webp`. El cambio está guardado en GitHub.
- **No realizado:** no se alteró producción, no se modificaron cuentas ni contenido de miembros, y no se cambió el proveedor de almacenamiento.
- **Validación pendiente:** el build de TypeScript/Vite y la comprobación visual en móvil/escritorio deben completarse mediante CI y revisión del despliegue. No se declara que la imagen se haya renderizado correctamente en navegador.
- **Bloqueos de lanzamiento que permanecen:** falta configurar un proveedor S3 compatible para sacar los medios del límite Neon de 512 MiB; faltan `RESEND_API_KEY`, `THE_CIRCLE_EMAIL_FROM` y `THE_CIRCLE_PUBLIC_URL` para habilitar recuperación por correo; no se ha verificado un panel operativo de moderación ni controles persistentes de limitación de intentos de acceso.
