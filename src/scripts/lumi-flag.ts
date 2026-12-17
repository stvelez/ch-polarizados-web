// Si el interruptor `lumi_enabled` está encendido, los enlaces de WhatsApp marcados con
// `data-wa` pasan del número de la tienda al del bot Lumi. Ante cualquier fallo no cambia nada.
import { LUMI_WHATSAPP, SHOP_PHONE } from '@/config/contact';

const soloDigitos = (n: string) => n.replace(/\D/g, '');

export async function aplicarInterruptorLumi(): Promise<void> {
  try {
    const r = await fetch('/api/flags.json/');
    if (!r.ok) return;
    const { lumi } = (await r.json()) as { lumi?: boolean };
    if (lumi !== true) return;
    const tienda = soloDigitos(SHOP_PHONE);
    const bot = soloDigitos(LUMI_WHATSAPP);
    document.querySelectorAll<HTMLAnchorElement>('a[data-wa]').forEach((a) => {
      a.href = a.href.replace(`wa.me/${tienda}`, `wa.me/${bot}`);
    });
  } catch {
    // Se queda el número de la tienda.
  }
}
