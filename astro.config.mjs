import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';
import sitemap from '@astrojs/sitemap';

import cloudflare from "@astrojs/cloudflare";

export default defineConfig({
  site: 'https://chpolarizados.com',

  // Las URL públicas llevan barra final (así las sirve Cloudflare y así van en el sitemap).
  trailingSlash: 'always',

  integrations: [
    tailwind(),
    sitemap(),
  ],

  image: {
    // Optimización de imágenes con Sharp
    service: {
      entrypoint: 'astro/assets/services/sharp',
    },
  },

  compressHTML: true,

  build: {
    inlineStylesheets: 'auto',
  },

  output: "hybrid",
  adapter: cloudflare()
});