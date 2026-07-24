import type { Nota } from '@/lib/types';

export const mockNotas: Nota[] = [
  {
    id: 'nota-001',
    leccionId: 'leccion-002',
    minuto: 2,
    tiempoSegundos: 135,
    texto: 'Importante: el prompt debe ser claro y específico sobre qué columnas quiero que Claude lea.',
    creadaEn: '2024-01-15T10:30:00Z',
  },
  {
    id: 'nota-002',
    leccionId: 'leccion-002',
    minuto: 5,
    tiempoSegundos: 305,
    texto: 'Truco: mencionar el rango de celdas en el prompt mejora mucho la precisión de Claude.',
    creadaEn: '2024-01-15T10:35:00Z',
  },
  {
    id: 'nota-003',
    leccionId: 'leccion-002',
    minuto: 7,
    tiempoSegundos: 425,
    texto: 'Recordar revisar los permisos del complemento antes de ejecutar.',
    creadaEn: '2024-01-15T10:40:00Z',
  },
];
