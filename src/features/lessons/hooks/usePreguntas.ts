import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { crearPregunta, getPreguntasByLeccion } from '@/features/lessons/api/preguntas';

export function usePreguntas(leccionId: string) {
  return useQuery({
    queryKey: ['preguntas', leccionId],
    queryFn: () => getPreguntasByLeccion(leccionId),
    enabled: !!leccionId,
  });
}

export function useCrearPregunta(leccionId: string) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ texto, esPublica }: { texto: string; esPublica: boolean }) =>
      crearPregunta(leccionId, texto, esPublica),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['preguntas', leccionId] });
    },
  });
}
