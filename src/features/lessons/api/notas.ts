import type { Nota } from '@/lib/types';
import { USE_MOCK, apiRequest } from '@/lib/api/client';
import { mockNotas } from '@/features/lessons/mock/notas.mock';

let notasMock = [...mockNotas];

export async function getNotasByLeccion(leccionId: string): Promise<Nota[]> {
  if (USE_MOCK) {
    await new Promise((r) => setTimeout(r, 150));
    return notasMock.filter((n) => n.leccionId === leccionId);
  }
  return apiRequest<Nota[]>(`/notas?leccionId=${leccionId}`);
}

export async function crearNota(
  leccionId: string,
  minuto: number,
  texto: string
): Promise<Nota> {
  if (USE_MOCK) {
    const nueva: Nota = {
      id: `nota-${Date.now()}`,
      leccionId,
      minuto,
      texto,
      creadaEn: new Date().toISOString(),
    };
    notasMock = [...notasMock, nueva];
    return nueva;
  }
  return apiRequest<Nota>('/notas', {
    method: 'POST',
    body: JSON.stringify({ leccionId, minuto, texto }),
  });
}

export async function eliminarNota(notaId: string): Promise<void> {
  if (USE_MOCK) {
    notasMock = notasMock.filter((n) => n.id !== notaId);
    return;
  }
  await apiRequest(`/notas/${notaId}`, { method: 'DELETE' });
}
