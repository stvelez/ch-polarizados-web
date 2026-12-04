export interface GalleryItem {
  /** Versión principal (≤800 px de ancho, ≤200 KB) */
  src: string;
  /** Versión pequeña (480 px) para srcset */
  src480?: string;
  alt: string;
  /** Servicio: 'Polarizado' | 'Sonido' | 'Eléctrico' (lo usan las páginas de servicio para filtrar) */
  category: string;
  /** Agrupación visual para los filtros de la galería (si no existe, se usa category) */
  group?: string;
  /** Dimensiones intrínsecas de `src`, para reservar espacio y evitar CLS */
  width?: number;
  height?: number;
}

/**
 * Galería de trabajos realizados.
 *
 * Las imágenes viven en /public/images/gallery/web/ como copias redimensionadas (480 y 800 px)
 * y con las placas difuminadas por privacidad. Los originales siguen en /public/images/gallery/.
 *
 * Para agregar una foto:
 * 1. Redimensiónala a 800 px de ancho (≤200 KB) y 480 px, y difumina placas legibles.
 * 2. Agrega un objeto a este array.
 *
 * Categorías disponibles: 'Polarizado' | 'Sonido' | 'Eléctrico'
 */
// Orden curado: las Frontier van separadas en masonry de 2 y 3 columnas; la home omite frontier-03
const base = '/images/gallery/web';

export const galleryItems: GalleryItem[] = [
  {
    src: `${base}/nissan-frontier-01-800.jpg`,
    src480: `${base}/nissan-frontier-01-480.jpg`,
    alt: 'Polarizado en el parabrisas de una Nissan Frontier con parrilla de techo',
    category: 'Polarizado',
    group: 'Camionetas',
    width: 800,
    height: 1067,
  },
  {
    src: `${base}/sedan-azul-01-800.jpg`,
    src480: `${base}/sedan-azul-01-480.jpg`,
    alt: 'Sedán azul con polarizado en el parabrisas y los vidrios laterales',
    category: 'Polarizado',
    group: 'Autos',
    width: 800,
    height: 1067,
  },
  {
    src: `${base}/nissan-xtrail-01-800.jpg`,
    src480: `${base}/nissan-xtrail-01-480.jpg`,
    alt: 'Nissan X-Trail plateada con polarizado en el parabrisas',
    category: 'Polarizado',
    group: 'SUV',
    width: 800,
    height: 1067,
  },
  {
    src: `${base}/chevrolet-spark-01-800.jpg`,
    src480: `${base}/chevrolet-spark-01-480.jpg`,
    alt: 'Chevrolet Spark blanco con polarizado oscuro en el parabrisas',
    category: 'Polarizado',
    group: 'Autos',
    width: 800,
    height: 1067,
  },
  {
    src: `${base}/sedan-blanco-01-800.jpg`,
    src480: `${base}/sedan-blanco-01-480.jpg`,
    alt: 'Vehículo blanco con polarizado oscuro en el parabrisas',
    category: 'Polarizado',
    group: 'Autos',
    width: 800,
    height: 1067,
  },
  {
    src: `${base}/nissan-frontier-02-800.jpg`,
    src480: `${base}/nissan-frontier-02-480.jpg`,
    alt: 'Nissan Frontier plateada con polarizado en vidrios, en el taller de CH Polarizados',
    category: 'Polarizado',
    group: 'Camionetas',
    width: 800,
    height: 1067,
  },
  {
    src: `${base}/nissan-frontier-03-800.jpg`,
    src480: `${base}/nissan-frontier-03-480.jpg`,
    alt: 'Vista frontal de una Nissan Frontier con polarizado instalado',
    category: 'Polarizado',
    group: 'Camionetas',
    width: 800,
    height: 1067,
  },
];
