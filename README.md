<p align="center">
  <img src="public/icono.svg" alt="Telemetría URU" width="120">
</p>

<h1 align="center">telemetria-uru.tech</h1>

<p align="center">
  Página pública del sistema distribuido de monitoreo y análisis de métricas de rendimiento
  <br>
  <a href="https://telemetria-uru.tech">telemetria-uru.tech</a>
</p>

Sitio estático en **Astro** que presenta el proyecto, su arquitectura en forma de mapa de metro y los objetivos de rendimiento del trabajo especial de grado. Se sirve directamente desde **Cloudflare Workers Assets**, sin servidor ni consumo de AWS.

> **Trabajo Especial de Grado**, Universidad Rafael Urdaneta. Esta página es la vitrina pública del sistema; el tablero y la aplicación observada viven en los otros repositorios de la organización.

## Características

- **Mapa de metro en SVG y CSS**: las cinco líneas de los nodos confluyen en el servidor central con animación ligera y soporte para `prefers-reduced-motion`.
- **Cero servidor**: Astro compila archivos estáticos en `dist/` y Cloudflare los sirve desde el borde.
- **Claro y oscuro automático**: responde a `prefers-color-scheme` usando la paleta oficial de Telemetría URU.
- **Tipografía local**: incluye `Figtree` mediante `@fontsource-variable/figtree`, sin peticiones a fuentes externas.

## Inicio rápido

```bash
git clone https://github.com/telemetria-uru/sitio-publico.git
cd sitio-publico
npm ci
npm run dev
```

Para probar la compilación final con las cabeceras de seguridad en **http://localhost:8790**:

```bash
npm run preview
```

Para publicar en Cloudflare:

```bash
npm run deploy
```

## Estructura del proyecto

```
src/pages/index.astro      contenido principal y secciones de la página
src/components/Mapa.astro  diagrama del mapa de metro en SVG (escritorio y móvil)
src/styles/global.css      paleta claro/oscuro, tipografía Figtree y diseño adaptable
public/icono.svg           icono del sitio y del repositorio
wrangler.jsonc             configuración de despliegue en Cloudflare Workers Assets
```

## Autores

[Marcelo Perozo](https://marcelopcx.me) y [Andrés Arrias](https://andresarrias.me). Tutor: Ing. Rafael Andrés Mata Ramos.

---

<p align="center"><em>Dedicated to Javier Pérez (<a href="https://github.com/kaucrow">@kaucrow</a>)</em></p>
