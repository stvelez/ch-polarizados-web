// Interruptores de la web, leídos en caliente desde Cloudflare KV (binding FLAGS).
// `lumi_enabled` = "on" manda los botones de WhatsApp al bot Lumi; cualquier otro valor
// (o si KV falla) deja el número de la tienda.
import type { APIRoute } from 'astro';
import { env } from 'cloudflare:workers';

export const prerender = false;

export const GET: APIRoute = async () => {
  let lumi = false;
  try {
    lumi = (await env.FLAGS?.get('lumi_enabled')) === 'on';
  } catch {
    lumi = false;
  }
  return new Response(JSON.stringify({ lumi }), {
    headers: {
      'content-type': 'application/json; charset=utf-8',
      // Cambios visibles en ~30 s; el resto del tiempo lo sirve la caché del borde.
      'cache-control': 'public, max-age=30',
    },
  });
};
