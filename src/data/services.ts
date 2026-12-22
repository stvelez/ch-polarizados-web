// Servicios de la portada, en el orden en que se muestran (los más pedidos primero).
export interface Servicio {
  id: string;
  nombre: string;
  /** Qué se hace, en una línea */
  incluye: string;
  href: string;
  /** Texto para el mensaje de WhatsApp: "Hola, quiero cotizar <cotizar>" */
  cotizar: string;
  /** Trazo SVG de 24x24 */
  icon: string;
}

export const servicios: Servicio[] = [
  {
    id: 'polarizado',
    nombre: 'Polarizado',
    incluye: 'Bloquea el 99% de los rayos UV y baja el calor dentro del carro.',
    href: '/polarizados/',
    cotizar: 'el polarizado de mi vehículo',
    icon: 'M3 5h18v14H3zM3 9h18M8 5v14',
  },
  {
    id: 'vidrios-electricos',
    nombre: 'Vidrios eléctricos',
    incluye: '¿No sube, suena o se cayó? Reparamos botón, motor y elevador.',
    href: '/vidrios-electricos/',
    cotizar: 'la reparación de un vidrio eléctrico',
    icon: 'M5 20V9l6-5h8v16zM5 9h14M15 12v5M13 14.5l2-2.5 2 2.5',
  },
  {
    id: 'sonido',
    nombre: 'Sonido',
    incluye: 'Autorradios táctiles, parlantes, subwoofers y plantas.',
    href: '/sonido/',
    cotizar: 'un sistema de sonido',
    icon: 'M11 5L6 9H3v6h3l5 4V5zM15.5 8.5a5 5 0 010 7M18.5 5.5a9 9 0 010 13',
  },
  {
    id: 'alarmas',
    nombre: 'Alarmas y bloqueo',
    incluye: 'Alarmas, bloqueo centralizado de puertas y seguros eléctricos.',
    href: '/alarmas/',
    cotizar: 'una alarma o bloqueo de puertas',
    icon: 'M6 11V8a6 6 0 0112 0v3M5 11h14v10H5zM12 15v2',
  },
  {
    id: 'camaras',
    nombre: 'Cámaras y sensores',
    incluye: 'Cámara de reversa, espejo con DVR y sensores de parqueo.',
    href: '/camaras/',
    cotizar: 'cámaras o sensores de parqueo',
    icon: 'M4 8h3l2-3h6l2 3h3v11H4zM12 17a3.5 3.5 0 100-7 3.5 3.5 0 000 7z',
  },
  {
    id: 'electrico',
    nombre: 'Eléctrico y luces',
    incluye: 'Diagnóstico eléctrico, luces LED y exploradoras.',
    href: '/electrico/',
    cotizar: 'un trabajo eléctrico',
    icon: 'M13 2L4 14h7l-1 8 9-12h-7l1-8z',
  },
];
