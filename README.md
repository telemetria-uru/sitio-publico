# telemetria-uru.tech

Página pública del trabajo especial de grado. Astro genera archivos estáticos y Cloudflare los sirve; no usa AWS.

- `npm install` y `npm run dev`: desarrollo.
- `npm run preview`: la versión final con sus cabeceras de seguridad, en http://localhost:8790.
- `npm run deploy`: publica en Cloudflare.

Los textos están en `src/pages/index.astro` y el mapa en `src/components/Mapa.astro`.
