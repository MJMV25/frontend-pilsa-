import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { getNotasByLeccion, crearNota, eliminarNota } from '@/features/lessons/api/notas';

export function useNotas(leccionId: string) {
  return useQuery({
    queryKey: ['notas', leccionId],
    queryFn: () => getNotasByLeccion(leccionId),
    enabled: !!leccionId,
  });
}

export function useCrearNota(leccionId: string) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ minuto, texto }: { minuto: number; texto: string }) =>
      crearNota(leccionId, minuto, texto),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['notas', leccionId] });
    },
  });
}

export function useEliminarNota(leccionId: string) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (notaId: string) => eliminarNota(notaId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['notas', leccionId] });
    },
  });
}
