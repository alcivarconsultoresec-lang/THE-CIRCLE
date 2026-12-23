# THE CIRCLE — Experiencia Web

Sitio web editorial e interactivo de **THE CIRCLE**, comunidad privada de adultos (+18) nacida en Santiago de Chile.

## Arquitectura y tecnologías

- **React 19 + TypeScript + Vite**
- **Vanilla CSS** con sistema de tokens extraídos directamente de los logotipos originales (`src/styles/tokens.css`, `global.css`, `sections.css`)
- **Framer Motion** (revelados `clip-path`, parallax de scroll, transiciones de pestañas y respeto automático a `prefers-reduced-motion`)
- **Lenis** (scroll suave con inercia)
- **Swiper** (carrusel editorial con `EffectCreative` para los 5 subgrupos)
- **React Router** preparado para evolución pública y privada (`/`, `/manifiesto`, `/partners`, `/cultura`, `/miembros`)

## Recursos visuales

Consulta [INVENTARIO_RECURSOS.md](./INVENTARIO_RECURSOS.md) para el registro completo de los 9 archivos originales preservados en `public/assets/originales/` y la fotografía editorial en `public/assets/editorial/`.

## Transparencia del modelo y formularios

- **Experiencias y partners**: esta etapa no publica locales propios, socios ficticios ni eventos confirmados; distingue explícitamente entre experiencias de terceros (*partners*) y futuras actividades de THE CIRCLE.
- **Incorporación (+18)**: sin base de datos ni backend conectado todavía. El formulario prepara la ficha localmente en el navegador para copiarla, descargarla (`.txt`) o abrir un borrador de correo.
- **Área privada (`/miembros`)**: reserva arquitectónica para futura autenticación; no simula inicios de sesión.

## Comandos

```bash
npm install
npm run dev
npm run build
npm run lint
```