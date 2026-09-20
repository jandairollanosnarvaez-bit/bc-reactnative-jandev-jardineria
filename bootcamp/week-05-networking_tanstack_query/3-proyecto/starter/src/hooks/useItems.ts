// src/hooks/useItems.ts
// Custom hooks que encapsulan la lógica de fetching del dominio
// (Empresa de Jardinería). Las pantallas consumen estos hooks,
// nunca llaman a apiClient directamente.

import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { apiClient, mapPostToGardenService } from '../services/api';
import type { CreateGardenServicePayload, GardenService } from '../types';

// ============================================================
// QUERY KEY
// ============================================================
// Centralizar la queryKey evita errores de typo al invalidar.
export const SERVICES_QUERY_KEY = ['garden-services'] as const;

// ============================================================
// useItems — obtener el catálogo de servicios
// ============================================================

export function useItems() {
  return useQuery<GardenService[]>({
    queryKey: SERVICES_QUERY_KEY,
    queryFn: async () => {
      const { data } = await apiClient.get('/posts?_limit=15');
      return data.map(mapPostToGardenService);
    },
  });
}

// ============================================================
// useItemById — obtener un servicio individual por ID
// ============================================================
// Usado en DetailScreen para obtener los detalles completos.

export function useItemById(id: string | number) {
  return useQuery<GardenService>({
    queryKey: [...SERVICES_QUERY_KEY, id],
    queryFn: async () => {
      const { data } = await apiClient.get(`/posts/${id}`);
      return mapPostToGardenService(data);
    },
    // La query solo corre si hay un id válido
    enabled: !!id,
  });
}

// ============================================================
// useCreateItem — crear un nuevo servicio
// ============================================================
// JSONPlaceholder acepta cualquier body en el POST y lo devuelve
// tal cual con un id nuevo, así que enviamos directamente la forma
// de GardenService (sin pasar por el mapper de /posts).

export function useCreateItem() {
  const queryClient = useQueryClient();

  return useMutation<GardenService, Error, CreateGardenServicePayload>({
    mutationFn: async (payload) => {
      const { data } = await apiClient.post('/posts', payload);
      return { ...payload, id: data.id as number };
    },
    onSuccess: () => {
      // Invalida el caché → TanStack Query refetch la lista automáticamente
      queryClient.invalidateQueries({ queryKey: SERVICES_QUERY_KEY });
    },
    onError: (error) => {
      console.error('Failed to create garden service:', error.message);
    },
  });
}

// ============================================================
// useDeleteItem — eliminar un servicio por ID
// ============================================================

export function useDeleteItem() {
  const queryClient = useQueryClient();

  return useMutation<void, Error, string | number>({
    mutationFn: async (id) => {
      await apiClient.delete(`/posts/${id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: SERVICES_QUERY_KEY });
    },
  });
}
