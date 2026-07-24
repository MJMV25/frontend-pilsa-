import { useQuery } from '@tanstack/react-query';
import { getLeccionById, getLeccionesByCurso } from '@/features/lessons/api/lecciones';

export function useLeccionesByCurso(cursoId: string) {
  return useQuery({
    queryKey: ['lecciones', cursoId],
    queryFn: () => getLeccionesByCurso(cursoId),
    enabled: !!cursoId,
  });
}

export function useLeccion(cursoId: string, leccionId: string) {
  return useQuery({
    queryKey: ['leccion', cursoId, leccionId],
    queryFn: () => getLeccionById(cursoId, leccionId),
    enabled: !!cursoId && !!leccionId,
  });
}
