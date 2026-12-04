import { defineConfig } from 'astro/config'

export default defineConfig({
  site: 'https://telemetria-uru.tech',
  // La política de seguridad (public/_headers) no permite estilos dentro del HTML.
  build: { inlineStylesheets: 'never' },
})
