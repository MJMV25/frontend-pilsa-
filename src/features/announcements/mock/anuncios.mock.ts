import type { Anuncio } from '@/lib/types';

export const mockAnuncios: Anuncio[] = [
  {
    id: 'anuncio-001',
    cursoId: 'curso-001',
    leccionId: 'leccion-001',
    titulo: '¡Bienvenidos al curso de Excel con Claude!',
    contenido:
      'Estamos muy emocionados de tenerte aquí. Este curso está diseñado para transformar la forma en que trabajas con Excel usando el poder de la IA. Asegúrate de tener Excel 2016 o superior instalado.',
    fecha: '2024-01-10T08:00:00Z',
    estado: 'leido',
    etiqueta: 'PUBLICACION',
  },
  {
    id: 'anuncio-002',
    cursoId: 'curso-001',
    leccionId: 'leccion-002',
    titulo: 'Nueva plantilla de práctica disponible',
    contenido:
      'Agregamos una plantilla con datos de ejemplo para que practiques la lectura de rangos y columnas desde Claude. La puedes descargar desde los archivos adjuntos de la lección.',
    fecha: '2024-01-22T15:30:00Z',
    estado: 'nuevo',
    etiqueta: 'PUBLICACION',
  },
  {
    id: 'anuncio-003',
    cursoId: 'curso-001',
    leccionId: 'leccion-002',
    titulo: 'Sesión en vivo reprogramada',
    contenido:
      'La sesión de preguntas sobre instalación de complementos se movió para el viernes a las 6:00 p. m. Conservaremos el mismo enlace de acceso.',
    fecha: '2024-01-24T18:00:00Z',
    estado: 'nuevo',
    etiqueta: 'REPROGRAMADO',
  },
  {
    id: 'anuncio-004',
    cursoId: 'curso-001',
    titulo: 'Nueva lección disponible: Automatización con macros',
    contenido:
      'Acabamos de publicar la lección 6 sobre automatización con macros. Hemos incluido un dataset de ejercicio especial con 1,000 filas para que practiques.',
    fecha: '2024-01-20T10:00:00Z',
    estado: 'nuevo',
    etiqueta: 'PUBLICACION',
  },
  {
    id: 'anuncio-005',
    cursoId: 'curso-002',
    leccionId: 'leccion-009',
    titulo: 'Bienvenido al curso de Diseño de Interfaces Premium',
    contenido:
      'Para aprovechar al máximo este curso necesitarás Figma. La versión gratuita es suficiente para completar todos los ejercicios.',
    fecha: '2024-01-12T09:00:00Z',
    estado: 'leido',
    etiqueta: 'PUBLICACION',
  },
];
