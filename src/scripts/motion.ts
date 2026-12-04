import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

// Instancia de Lenis (null en móvil o con prefers-reduced-motion)
export let lenis: Lenis | null = null;
export { gsap, ScrollTrigger };

let iniciado = false;

/**
 * Inicializa el motor de movimiento. Idempotente: solo actúa en la primera llamada.
 * Atributos soportados:
 *  - [data-reveal]            fade + translateY al entrar en viewport
 *  - [data-stagger]           hijos directos: cada uno se revela al entrar en viewport
 *
 * Seguridad: el CSS solo oculta bajo `html.motion-ready` (se añade aquí, tras registrar los
 * triggers). Si hay un error o ya saltó `motion-failsafe` (Layout, 2 s) no se oculta nada.
 *  - [data-parallax="0.2"]    parallax en Y con scrub (el valor es la intensidad)
 */
export function initMotion(): void {
  if (iniciado || typeof window === 'undefined') return;
  iniciado = true;

  const html = document.documentElement;
  // El failsafe ya saltó (motor tardío): el contenido está visible, no lo ocultamos de nuevo
  if (html.classList.contains('motion-failsafe')) return;

  try {
    registrar();
    html.classList.add('motion-ready');
  } catch (err) {
    console.error('[motion] fallo al iniciar, se muestra todo', err);
    html.classList.add('motion-failsafe');
    html.classList.remove('motion-ready');
    gsap.set('[data-reveal], [data-stagger] > *', { clearProps: 'all' });
  }
}

function registrar(): void {
  gsap.registerPlugin(ScrollTrigger);
  // Si la página carga ya posicionada (ancla #id o scroll restaurado), los triggers nacen con el
  // scroll dentro de su rango y nadie los avisa: forzar una actualización tras registrarlos.
  setTimeout(() => ScrollTrigger.update(), 50);
  // Fuentes e imágenes mueven el layout: recalcular posiciones al terminar de cargar
  if (document.readyState === 'complete') setTimeout(() => ScrollTrigger.refresh(), 250);
  else window.addEventListener('load', () => ScrollTrigger.refresh(), { once: true });

  const mm = gsap.matchMedia();

  // ── Movimiento normal ────────────────────────────────────────────────
  mm.add('(prefers-reduced-motion: no-preference)', () => {
    // Lenis solo en escritorio y sin syncTouch
    if (window.matchMedia('(min-width: 768px)').matches) {
      lenis = new Lenis({ syncTouch: false });
      lenis.on('scroll', ScrollTrigger.update);
      const tick = (t: number) => lenis?.raf(t * 1000);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);
      return () => {
        gsap.ticker.remove(tick);
        lenis?.destroy();
        lenis = null;
      };
    }
  });

  mm.add('(prefers-reduced-motion: no-preference)', () => {
    const opciones = { start: 'top 92%', once: true } as const;

    gsap.utils.toArray<HTMLElement>('[data-reveal]').forEach((el) => {
      gsap.fromTo(
        el,
        { autoAlpha: 0, y: 16 },
        {
          autoAlpha: 1,
          y: 0,
          duration: 0.6,
          ease: 'expo.out',
          scrollTrigger: { trigger: el, ...opciones },
        }
      );
    });

    // Cada hijo tiene su propio trigger (igual que data-reveal: sigue funcionando si la página
    // carga ya posicionada en una ancla). Los hijos de una misma fila se escalonan 0.08 s.
    gsap.utils.toArray<HTMLElement>('[data-stagger]').forEach((el) => {
      const hijos = Array.from(el.children) as HTMLElement[];
      const filas: number[] = [];
      hijos.forEach((hijo) => {
        const top = Math.round(hijo.offsetTop / 8);
        const indice = filas.filter((t) => t === top).length;
        filas.push(top);
        gsap.fromTo(
          hijo,
          { autoAlpha: 0, y: 16 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.6,
            delay: indice * 0.08,
            ease: 'expo.out',
            scrollTrigger: { trigger: hijo, ...opciones },
          }
        );
      });
    });

    gsap.utils.toArray<HTMLElement>('[data-parallax]').forEach((el) => {
      const k = parseFloat(el.dataset.parallax || '0.2') || 0.2;
      gsap.fromTo(
        el,
        { yPercent: -k * 50 },
        {
          yPercent: k * 50,
          ease: 'none',
          scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true },
        }
      );
    });
  });

  // ── Reduced motion: sin transformaciones, solo fundido corto ─────────
  mm.add('(prefers-reduced-motion: reduce)', () => {
    const els = gsap.utils.toArray<HTMLElement>('[data-reveal]');
    gsap.utils
      .toArray<HTMLElement>('[data-stagger]')
      .forEach((el) => els.push(...(Array.from(el.children) as HTMLElement[])));
    els.forEach((el) => {
      gsap.fromTo(
        el,
        { autoAlpha: 0 },
        {
          autoAlpha: 1,
          duration: 0.15,
          ease: 'none',
          scrollTrigger: { trigger: el, start: 'top 95%', once: true },
        }
      );
    });
  });
}
