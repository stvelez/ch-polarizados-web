import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

import cloudflare from "@astrojs/cloudflare";

export default defineConfig({
  site: 'https://chpolarizados.com',

  // Las URL públicas llevan barra final (así las sirve Cloudflare y así van en el sitemap).
  trailingSlash: 'always',

  integrations: [
    sitemap(),
  ],

  // HTML comprimido respetando los espacios entre elementos (Astro 7 los quitaría por defecto).
  compressHTML: true,

  build: {
    inlineStylesheets: 'auto',
  },

  // Mismos navegadores que con Astro 4. Los de Vite 8 escriben el CSS adaptable como
  // `(width>=1024px)`, que los iPhone con iOS 16.3 o menor ignoran.
  vite: {
    build: {
      target: 'es2020',
      cssTarget: ['edge88', 'firefox78', 'chrome87', 'safari14'],
    },
  },

  // Todo se genera al compilar; solo las rutas con `prerender = false` corren en el Worker.
  output: 'static',

  // La web no usa sesiones: sin esto el adaptador crearía un KV `SESSION` al desplegar.
  session: false,

  // `compile`: imágenes optimizadas con Sharp al compilar, sin el servicio Images de Cloudflare.
  adapter: cloudflare({ imageService: 'compile' }),
});
