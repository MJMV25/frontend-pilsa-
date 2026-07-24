import type { Pregunta } from '@/lib/types';
import { USE_MOCK, apiRequest } from '@/lib/api/client';
import { mockPreguntas } from '@/features/lessons/mock/preguntas.mock';

let preguntasMock = [...mockPreguntas];

function sortNewestFirst(questions: Pregunta[]) {
  return [...questions].sort(
    (first, second) => new Date(second.creadaEn).getTime() - new Date(first.creadaEn).getTime()
  );
}

export async function getPreguntasByLeccion(leccionId: string): Promise<Pregunta[]> {
  if (USE_MOCK) {
    await new Promise((r) => setTimeout(r, 200));
    return sortNewestFirst(preguntasMock.filter((p) => p.leccionId === leccionId));
  }
  return apiRequest<Pregunta[]>(`/preguntas?leccionId=${leccionId}`);
}

export async function crearPregunta(
  leccionId: string,
  texto: string,
  esPublica: boolean = true
): Promise<Pregunta> {
  if (USE_MOCK) {
    const nueva: Pregunta = {
      id: `pregunta-${Date.now()}`,
      leccionId,
      autor: 'TÃº',
      texto,
      respuestas: [],
      esPublica,
      creadaEn: new Date().toISOString(),
    };
    preguntasMock = [nueva, ...preguntasMock];
    return nueva;
  }
  return apiRequest<Pregunta>('/preguntas', {
    method: 'POST',
    body: JSON.stringify({ leccionId, texto, esPublica }),
  });
}
