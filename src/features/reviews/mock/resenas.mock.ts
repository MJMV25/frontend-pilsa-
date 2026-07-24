import type { Resena } from '@/lib/types';

export const mockResenas: Resena[] = [
  {
    id: 'resena-001',
    cursoId: 'curso-001',
    leccionId: 'leccion-002',
    autor: 'Valentina Pérez',
    calificacion: 5,
    comentario:
      'La explicación fue directa y el ejemplo con columnas reales me ayudó a entender cómo pedirle contexto a Claude.',
    fecha: '2024-01-18T16:45:00Z',
  },
  {
    id: 'resena-002',
    cursoId: 'curso-001',
    leccionId: 'leccion-002',
    autor: 'Santiago Díaz',
    calificacion: 4,
    comentario:
      'Muy útil. Me gustaría ver otro ejemplo con datos desordenados, pero la base quedó clara.',
    fecha: '2024-01-17T12:10:00Z',
  },
  {
    id: 'resena-003',
    cursoId: 'curso-001',
    leccionId: 'leccion-002',
    autor: 'Camila Torres',
    calificacion: 5,
    comentario:
      'Excelente ritmo. La nota sobre permisos del complemento me evitó perder tiempo durante la instalación.',
    fecha: '2024-01-16T19:25:00Z',
  },
  {
    id: 'resena-004',
    cursoId: 'curso-002',
    leccionId: 'leccion-009',
    autor: 'Mateo Vargas',
    calificacion: 5,
    comentario:
      'Buena introducción para aterrizar el flujo de diseño antes de abrir Figma.',
    fecha: '2024-01-19T09:35:00Z',
  },
];
