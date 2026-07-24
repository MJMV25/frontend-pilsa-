import type { Curso } from '@/lib/types';
import { USE_MOCK, apiRequest } from '@/lib/api/client';
import { mockCursos } from '@/features/courses/mock/cursos.mock';

export async function getCursos(): Promise<Curso[]> {
  if (USE_MOCK) {
    await new Promise((r) => setTimeout(r, 300)); // simulate network
    return mockCursos;
  }
  return apiRequest<Curso[]>('/cursos');
}

export async function getCursoById(id: string): Promise<Curso | null> {
  if (USE_MOCK) {
    await new Promise((r) => setTimeout(r, 200));
    return mockCursos.find((c) => c.id === id) ?? null;
  }
  return apiRequest<Curso>(`/cursos/${id}`);
}

export async function getCursosCompletados(): Promise<Curso[]> {
  if (USE_MOCK) {
    await new Promise((r) => setTimeout(r, 300));
    return mockCursos.filter((c) => c.progreso === 100);
  }
  return apiRequest<Curso[]>('/cursos?completados=true');
}
