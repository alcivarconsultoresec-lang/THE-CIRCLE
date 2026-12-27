# THE CIRCLE — Generación de imágenes (ComfyUI)

Estado: integración técnica preparada; generación remota pendiente de credenciales de proveedor y de un modelo con licencia comercial compatible.

## Decisión de modelo

No se incorpora Krea 2 FinePorn como modelo de producción. FinePorn se basa en Krea 2; la licencia comunitaria de Krea 2 restringe el uso comercial. El hecho de que el worker y su código sean públicos no concede derechos comerciales sobre los pesos ni sobre sus derivados. Antes de cargar cualquier workflow, verificar por separado:

1. Licencia del modelo base.
2. Permisos del checkpoint/merge/LoRA y de cada componente derivado.
3. Permiso para uso comercial de los outputs.
4. Restricciones específicas de contenido adulto y de distribución en una plataforma comunitaria.

Referencias:
- Worker FinePorn: https://github.com/afterdark-workers/krea2-fineporn
- Krea 2 Community License: https://krea.ai/krea-2-licensing
- RunPod worker ComfyUI: https://github.com/runpod-workers/worker-comfyui

## Qué quedó implementado

- Endpoint privado `POST /api/image-generation?action=start`: envía un workflow ComfyUI en modo asíncrono.
- Endpoint privado `GET /api/image-generation?action=status&id=...`: consulta estado, persiste el PNG generado en el almacenamiento multimedia existente y devuelve la imagen.
- Autorización con `THE_CIRCLE_ADMIN_KEY` (header `x-admin-key`) o `THE_CIRCLE_OWNER_LINK_KEY` (header `x-owner-link`).
- Registro de trabajo cifrado con `THE_CIRCLE_DATA_KEY`.
- Persistencia mediante el módulo existente `api/_media-storage.js`; no se modifica ni migra el contenido histórico.
- Límite de imagen de 6 MB por resultado y resolución máxima de 2,1 MP.
- Validación básica para bloquear prompts que sexualicen menores o soliciten representaciones sexuales de personas reales identificables.
- Interfaz privada en `/studio.html`. La clave solo permanece en memoria durante la sesión de la página; no se escribe en localStorage.
- Las imágenes generadas se guardan, pero no se publican automáticamente.

## Configuración del servidor

En el proyecto Vercel `the-circle-community`, añadir como variables de entorno (Production y Preview según corresponda):

- `RUNPOD_ENDPOINT_ID`: ID del endpoint RunPod Serverless.
- `RUNPOD_API_KEY`: API key restringida a ese endpoint.

Ya deben existir las variables de la aplicación:
- `DATABASE_URL`
- `THE_CIRCLE_DATA_KEY`
- `THE_CIRCLE_ADMIN_KEY` o `THE_CIRCLE_OWNER_LINK_KEY`

No colocar secretos en GitHub, archivos del frontend, prompts, workflow packs ni logs.

## Workflow pack

La interfaz acepta un archivo JSON con el formato `pack/1` y motor `comfyui`. El objeto debe incluir:
- `workflow`: grafo API de ComfyUI.
- `prompt`: [nodeId, inputName].
- `seed`: [nodeId, inputName].
- `width`: [nodeId, inputName].
- `height`: [nodeId, inputName].

La interfaz no incluye un workflow ni pesos de FinePorn por defecto. Esto es deliberado: no activar un modelo cuya licencia no autorice el uso comercial del producto.

## Prueba de uso

1. Desplegar esta rama en un entorno Preview con las variables configuradas.
2. Abrir `/studio.html`.
3. Introducir la clave administrativa y cargar un workflow pack de un modelo autorizado para uso comercial.
4. Generar una imagen de prueba con personas ficticias adultas.
5. Confirmar que el trabajo pasa a COMPLETED, que la imagen aparece y que el ID corresponde a un objeto persistido en el almacenamiento de THE CIRCLE.

## Límites actuales

- No se ha creado un endpoint RunPod ni se ha consumido GPU. La integración de código no genera cargos por sí misma.
- No se puede verificar una generación real hasta disponer de endpoint y clave.
- RunPod Serverless factura el tiempo de GPU; el modo async evita mantener abierta una función Vercel mientras el modelo genera.
- La licencia del modelo debe estar validada antes de publicar outputs comercialmente.
- La salida se guarda en almacenamiento multimedia, pero no se publica en feed/editorial automáticamente.


## Verificación del paquete (27-12-2026)

- Build de Vercel: **READY**.
- Preview: https://the-circle-community-kbaq4t2kt.vercel.app
- Image Studio: `/studio.html` respondió HTTP 200.
- Endpoint sin credencial: respondió HTTP 401 con mensaje de acceso restringido, confirmando que no queda abierto al público.
- No se creó endpoint GPU, no se envió ningún trabajo de generación y no se incurrió en consumo de RunPod.
- Pull request de revisión: https://github.com/alcivarconsultoresec-lang/THE-CIRCLE/pull/8 (draft; no integrado en producción).

La prueba funcional de generación queda pendiente de las credenciales del endpoint y de un workflow/modelo cuya licencia permita el uso comercial. La rama y el preview no modifican `main` ni el dominio de producción.
