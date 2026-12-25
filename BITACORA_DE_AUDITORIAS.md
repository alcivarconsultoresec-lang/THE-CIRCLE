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

