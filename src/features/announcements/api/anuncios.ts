import type { Anuncio } from '@/lib/types';
import { USE_MOCK, apiRequest } from '@/lib/api/client';
import { mockAnuncios } from '@/features/announcements/mock/anuncios.mock';

export async function getAnunciosByCurso(cursoId: string): Promise<Anuncio[]> {
  if (USE_MOCK) {
    await new Promise((r) => setTimeout(r, 150));
    return mockAnuncios.filter((a) => a.cursoId === cursoId);
  }
  return apiRequest<Anuncio[]>(`/anuncios?cursoId=${cursoId}`);
}

export async function getAnunciosRecientes(): Promise<Anuncio[]> {
  if (USE_MOCK) {
    await new Promise((r) => setTimeout(r, 150));
    return mockAnuncios.filter((a) => a.estado === 'nuevo');
  }
  return apiRequest<Anuncio[]>('/anuncios?estado=nuevo');
}
