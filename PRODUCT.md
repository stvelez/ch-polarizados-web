# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Particulares del área metropolitana de Medellín (dueños de carro, camioneta o SUV) que necesitan
polarizado, sonido, alarmas, cámaras o arreglos eléctricos para su vehículo y prefieren resolverlo
en un solo taller. Llegan sobre todo desde el celular (Google, Instagram o recomendación) y cierran
la cotización por WhatsApp. Otros públicos (flotas, empresas) no están confirmados.

## Product Purpose

Sitio público de CH Polarizados, taller automotriz de Medellín. Su trabajo es que un visitante
entienda qué servicios hay, confíe en el taller y escriba por WhatsApp para cotizar. Éxito: más
conversaciones de WhatsApp calificadas y más visitas al taller, no navegación por navegar.

## Positioning

Un solo taller para todo el vehículo: polarizado, sonido, alarmas, cámaras y sistema eléctrico
resueltos en el mismo lugar, con técnicos expertos y trato directo, sin mandar al cliente a buscar
lo que falta en otro sitio (propuesta de valor del perfil empresarial).

## Operating Context

- Sede única: Cra. 64c #75a-15, Barrio Caribe, Medellín. Atención presencial de lunes a sábado,
  8:30 a.m. a 6:00 p.m.; contacto directo por WhatsApp Business (305 400 1112).
- Empresa fundada en 2016, persona natural, 5 personas. Instagram: @chpolarizados.
- Los servicios son instalaciones físicas hechas en el taller; la web no vende ni agenda en línea.
- El mensaje de WhatsApp de cada servicio llega prellenado ("Hola, quiero cotizar …").

## Capabilities and Constraints

- Servicios publicados (cada uno con página propia): polarizado (nanocerámica y HD), sonido,
  alarmas y bloqueo de puertas, cámaras, sistema eléctrico. Además hay blog de SEO.
- La web NO muestra precios ni rangos: toda cotización pasa por WhatsApp. Decisión confirmada por
  el dueño; no inventar rangos.
- Astro 4 + Tailwind 3, despliegue en Cloudflare (adapter, wrangler). Sitemap generado
  (`sitemap-index.xml`).
- Idioma: español de Colombia.
- Pendiente de definir: reseñas de Google enlazadas, antes y después, fotos propias de sonido,
  alarmas, cámaras y eléctrico.

## Brand Commitments

- Nombre: CH Polarizados. Logos en `docs/` (`logo.png`, `logo web.png`, `logo negro.png`).
- Rojo de marca #C5002C sobre negro; es la identidad existente y se conserva.
- Hero cinematográfico oscuro aprobado por el dueño como estándar visual del sitio.
- Tipografía de títulos Archivo ancha y ligera (reemplaza a Unbounded por la forma de su E); Inter para texto y UI (revisada y mantenida).

## Evidence on Hand

- 6 testimonios escritos en el sitio, con nombre de cliente y servicio (en
  `src/components/Testimonials.astro`).
- Fotos reales de trabajos de polarizado (7 en `public/images/gallery/`, con placas difuminadas en
  `gallery/web/`). No hay fotos propias de sonido, alarmas, cámaras ni eléctrico, ni antes y
  después: no fabricarlos.
- Cifras ya publicadas en el sitio: +10 años, +5.000 clientes, hasta 5 años de garantía en
  polarizado, "5★". Son afirmaciones del dueño, no verificadas aquí.
- Cuidado con "5★": el perfil empresarial (marzo 2026) indica solo 3 reseñas en Google frente a 28
  de un competidor cercano; no presentar volumen de reseñas que no existe.
- Clips y pósters de movimiento por servicio generados con Remotion (`hero-video/`), no son
  material real del taller.

## Product Principles

1. Cotizar por WhatsApp está siempre a un clic o a un scroll corto.
2. Mostrar trabajo y oficio real antes que adjetivos; no inventar pruebas.
3. Cada servicio se entiende de un vistazo, sin recorrer capítulos de scroll.
4. Sin precios publicados: orientar con calidad, garantía y proceso.
5. Un solo tono de voz cercano y directo, de taller y no de agencia.

## Accessibility & Inclusion

Objetivo WCAG AA (contraste y foco visible). Respetar `prefers-reduced-motion`: sin autoplay ni
parallax. Pensado primero para celular con datos móviles: peso ligero y sin video con ahorro de
datos.
