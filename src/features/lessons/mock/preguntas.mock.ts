import type { Pregunta } from '@/lib/types';

export const mockPreguntas: Pregunta[] = [
  {
    id: 'pregunta-001',
    leccionId: 'leccion-002',
    autor: 'María López',
    avatarUrl: undefined,
    texto: '¿Qué pasa si Claude no entiende el formato de mis datos?',
    esPublica: true,
    creadaEn: '2024-01-14T09:00:00Z',
    respuestas: [
      {
        id: 'respuesta-001',
        preguntaId: 'pregunta-001',
        autor: 'Carlos Mendoza',
        texto:
          'Si la IA tiene problemas leyendo tus registros, asegúrate de incluir encabezados claros, evitar celdas combinadas e indicar el formato exacto esperado en tu prompt.',
        esInstructor: true,
        creadaEn: '2024-01-14T10:30:00Z',
      },
    ],
  },
  {
    id: 'pregunta-002',
    leccionId: 'leccion-002',
    autor: 'Juan Rodríguez',
    texto: '¿Funciona igual en Excel Online que en la versión de escritorio?',
    esPublica: true,
    creadaEn: '2024-01-15T14:00:00Z',
    respuestas: [
      {
        id: 'respuesta-002',
        preguntaId: 'pregunta-002',
        autor: 'Carlos Mendoza',
        texto:
          'Por ahora el complemento está optimizado para Excel de escritorio. Excel Online tiene limitaciones con algunos complementos de terceros.',
        esInstructor: true,
        creadaEn: '2024-01-15T15:00:00Z',
      },
    ],
  },
  {
    id: 'pregunta-003',
    leccionId: 'leccion-002',
    autor: 'Ana Martínez',
    texto: '¿Hay un límite de filas que Claude puede leer a la vez?',
    esPublica: true,
    creadaEn: '2024-01-16T08:00:00Z',
    respuestas: [],
  },
  {
    id: 'pregunta-004',
    leccionId: 'leccion-009',
    autor: 'Lucía Herrera',
    texto: '¿Conviene preparar primero los componentes en Figma antes de empezar el prototipo?',
    esPublica: true,
    creadaEn: '2024-01-18T11:20:00Z',
    respuestas: [],
  },
];
