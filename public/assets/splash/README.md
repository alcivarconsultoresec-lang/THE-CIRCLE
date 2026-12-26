# Living Splash assets

Los cuatro archivos WebP de este directorio son las fotografías entregadas por el usuario. No sustituirlas por imágenes de stock ni generar reemplazos.

| Archivo | Uso |
|---|---|
| splash-comunidad.webp | Inicio de Comunidad |
| splash-cine-debate.webp | Editorial |
| splash-partners.webp | Explorar y Conectar / campañas de partners |
| splash-exploracion.webp | Perfil y contenidos de exploración |

Conservar la relación de aspecto original. La fotografía vertical de exploración se utiliza en su propia variante y no debe forzarse a panorámica. Los tres archivos horizontales mantienen 16:9.

El componente `src/features/community/LivingSplash.tsx` consume estas rutas. La máscara y los degradados se encargan de fundir el splash con el fondo de cada sección; no añadir tarjetas, marcos ni separaciones duras.

Los cuatro binarios originales fueron incorporados a esta rama el 26-12-2026. Esta actualización solicita la compilación de la vista previa para validar su publicación.
