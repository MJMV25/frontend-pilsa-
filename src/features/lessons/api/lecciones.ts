import type { Leccion } from '@/lib/types';
import { USE_MOCK, apiRequest } from '@/lib/api/client';
import { mockCursos } from '@/features/courses/mock/cursos.mock';

export async function getLeccionesByCurso(cursoId: string): Promise<Leccion[]> {
  if (USE_MOCK) {
    await new Promise((r) => setTimeout(r, 200));
    const curso = mockCursos.find((c) => c.id === cursoId);
    return curso?.lecciones ?? [];
  }
  return apiRequest<Leccion[]>(`/cursos/${cursoId}/lecciones`);
}

export async function getLeccionById(
  cursoId: string,
  leccionId: string
): Promise<Leccion | null> {
  if (USE_MOCK) {
    await new Promise((r) => setTimeout(r, 150));
    const curso = mockCursos.find((c) => c.id === cursoId);
    return curso?.lecciones.find((l) => l.id === leccionId) ?? null;
  }
  return apiRequest<Leccion>(`/cursos/${cursoId}/lecciones/${leccionId}`);
}

export async function marcarLeccionCompletada(
  cursoId: string,
  leccionId: string
): Promise<void> {
  if (USE_MOCK) {
    // Update in-memory mock
    const curso = mockCursos.find((c) => c.id === cursoId);
    if (curso) {
      const leccion = curso.lecciones.find((l) => l.id === leccionId);
      if (leccion) leccion.completada = true;
    }
    return;
  }
  await apiRequest(`/cursos/${cursoId}/lecciones/${leccionId}/completar`, {
    method: 'POST',
  });
}
