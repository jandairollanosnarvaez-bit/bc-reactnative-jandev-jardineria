// src/hooks/useItems.ts
// Custom hooks para CRUD de servicios de jardinería usando
// TanStack Query + Axios.

import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';

import { apiClient, mapPostToGardenService } from '../services/api';
import type {
  CreateGardenServicePayload,
  GardenService,
  UpdateGardenServicePayload,
} from '../types';

export const ITEMS_QUERY_KEY = ['garden-services'] as const;

// ─────────────────────────────────────────
// READ — lista de servicios
// ─────────────────────────────────────────

export function useItems() {
  return useQuery<GardenService[]>({
    queryKey: ITEMS_QUERY_KEY,
    queryFn: () =>
      apiClient
        .get('/posts?_limit=15')
        .then((r) => r.data.map(mapPostToGardenService)),
  });
}

// ─────────────────────────────────────────
// READ — servicio individual (para el formulario Edit)
// ─────────────────────────────────────────

export function useItemById(id: number | string) {
  return useQuery<GardenService>({
    queryKey: [...ITEMS_QUERY_KEY, id],
    queryFn: () =>
      apiClient.get(`/posts/${id}`).then((r) => mapPostToGardenService(r.data)),
    enabled: !!id,
  });
}

// ─────────────────────────────────────────
// CREATE
// ─────────────────────────────────────────
// JSONPlaceholder acepta cualquier body en el POST y lo devuelve tal
// cual con un id nuevo, así que enviamos directamente la forma de
// GardenService (sin pasar por el mapper de /posts).

export function useCreateItem() {
  const queryClient = useQueryClient();
  return useMutation<GardenService, Error, CreateGardenServicePayload>({
    mutationFn: (payload) =>
      apiClient.post('/posts', payload).then((r) => ({ ...payload, id: r.data.id as number })),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ITEMS_QUERY_KEY });
    },
  });
}

// ─────────────────────────────────────────
// UPDATE — para el formulario Edit
// ─────────────────────────────────────────

export function useUpdateItem() {
  const queryClient = useQueryClient();
  return useMutation<GardenService, Error, UpdateGardenServicePayload>({
    mutationFn: (payload) =>
      apiClient.put(`/posts/${payload.id}`, payload).then(() => payload),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ITEMS_QUERY_KEY });
      queryClient.invalidateQueries({ queryKey: [...ITEMS_QUERY_KEY, variables.id] });
    },
  });
}
