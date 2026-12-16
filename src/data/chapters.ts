// Capítulos del hero (carrusel autónomo de 100svh, sin pin ni scroll-jacking).
// `fondo`: 'imagen' usa fotos reales en /images/hero/<imagen>-{800,1600}.{avif,webp};
// 'ondas' (sonido) y 'visor' (cámaras) son capas CSS animadas sobre carbón.
// `video` es opcional: si se define, solo se carga y reproduce el capítulo activo
// (nunca con prefers-reduced-motion ni con ahorro de datos). La imagen/capa CSS
// queda debajo como respaldo y el video aparece con fundido cuando ya reproduce.

export interface HeroVideo {
  mp4: string;
  webm?: string;
  poster?: string;
}

export interface HeroChapter {
  id: string;
  titulo: string;
  subtitulo: string;
  href: string;
  /** Texto para el mensaje de WhatsApp: "Hola, quiero cotizar <cotizar>" */
  cotizar: string;
  fondo: 'imagen' | 'ondas' | 'visor';
  imagen?: string; // ruta base sin sufijo ni extensión
  video?: HeroVideo;
}

/** Rutas estándar de los clips generados por el agente Remotion. */
const clip = (id: string, conWebm = true): HeroVideo => ({
  mp4: `/videos/hero/${id}.mp4`,
  webm: conWebm ? `/videos/hero/${id}.webm` : undefined,
  poster: `/videos/hero/${id}-poster.webp`,
});

export const heroChapters: HeroChapter[] = [
  {
    id: 'polarizado',
    titulo: 'Polarizado',
    subtitulo: 'Nanocerámica con bloqueo UV 99% y garantía de hasta 5 años',
    href: '/polarizados/',
    cotizar: 'el polarizado de mi vehículo',
    fondo: 'imagen',
    imagen: '/images/hero/polarizado',
  },
  {
    id: 'sonido',
    titulo: 'Sonido',
    subtitulo: 'Audio de alta fidelidad instalado a la medida de tu vehículo',
    href: '/sonido/',
    cotizar: 'un sistema de sonido',
    fondo: 'ondas',
  },
  {
    id: 'alarmas',
    titulo: 'Alarmas',
    subtitulo: 'Alarmas y bloqueo de puertas instalados por técnicos especializados',
    href: '/alarmas/',
    cotizar: 'una alarma o bloqueo de puertas',
    fondo: 'imagen',
    imagen: '/images/hero/alarmas',
  },
  {
    id: 'camaras',
    titulo: 'Cámaras',
    subtitulo: 'Cámaras de reversa, espejos DVR y sensores de parqueo',
    href: '/camaras/',
    cotizar: 'cámaras o sensores de parqueo',
    fondo: 'visor',
  },
  {
    id: 'electrico',
    titulo: 'Eléctrico',
    subtitulo: 'Diagnóstico, vidrios eléctricos e iluminación LED para tu carro',
    href: '/electrico/',
    cotizar: 'un trabajo eléctrico',
    fondo: 'imagen',
    imagen: '/images/hero/electrico',
  },
];

// Capítulos con clip en public/videos/hero/ (1920x1080, 6 s en bucle, sin audio).
// En `sonido` el webm pesa más que el mp4, así que solo se sirve el mp4.
const conVideo: string[] = ['polarizado', 'sonido', 'alarmas', 'camaras', 'electrico'];
const sinWebm: string[] = ['sonido'];
heroChapters.forEach((c) => {
  if (conVideo.includes(c.id)) c.video = clip(c.id, !sinWebm.includes(c.id));
});

/** srcset de una imagen de capítulo en un formato dado. */
export const heroSrcset = (base: string, fmt: 'avif' | 'webp') =>
  `${base}-800.${fmt} 800w, ${base}-1600.${fmt} 1600w`;
