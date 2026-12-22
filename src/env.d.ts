/// <reference path="../.astro/types.d.ts" />

// Bindings de `wrangler.jsonc` que usa el código del Worker.
declare module 'cloudflare:workers' {
  export const env: { FLAGS?: { get(clave: string): Promise<string | null> } };
}
