import { useQuery } from '@tanstack/react-query';
import { getCursos, getCursoById, getCursosCompletados } from '@/features/courses/api/cursos';

export function useCursos() {
  return useQuery({
    queryKey: ['cursos'],
    queryFn: getCursos,
  });
}

export function useCurso(cursoId: string) {
  return useQuery({
    queryKey: ['curso', cursoId],
    queryFn: () => getCursoById(cursoId),
    enabled: !!cursoId,
  });
}

export function useCursosCompletados() {
  return useQuery({
    queryKey: ['cursos', 'completados'],
    queryFn: getCursosCompletados,
  });
}
