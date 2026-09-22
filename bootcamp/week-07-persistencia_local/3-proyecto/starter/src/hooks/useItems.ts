// src/hooks/useItems.ts
// TanStack Query hooks con caché AsyncStorage para soporte offline.
// Incluye caché local y fallback offline.

import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { createItem, fetchItemById, fetchItems, updateItem } from '../services/api';
import type { Item, ItemsWithSource } from '../types';

// ─── Query keys ───────────────────────────────────────────────────────────────
const ITEMS_QUERY_KEY = ['items'] as const;

// ─── AsyncStorage key para caché offline ─────────────────────────────────────
const CACHE_KEY = '@items_cache';
const LOCAL_ITEMS_KEY = '@local_items';

// ─── useItems — lista con caché offline ───────────────────────────────────────
export function useItems() {
  return useQuery<ItemsWithSource>({
    queryKey: ITEMS_QUERY_KEY,
    queryFn: async (): Promise<ItemsWithSource> => {
      try {
        const data = await fetchItems();
        const localItemsJson = await AsyncStorage.getItem(LOCAL_ITEMS_KEY);
        const localItems = localItemsJson ? JSON.parse(localItemsJson) as Item[] : [];
        const networkIds = new Set(data.map((item) => String(item.id)));
        const items = [...localItems.filter((item) => !networkIds.has(String(item.id))), ...data];
        await AsyncStorage.setItem(CACHE_KEY, JSON.stringify(items));
        return { items, source: 'network' };
      } catch {
        const cached = await AsyncStorage.getItem(CACHE_KEY);
        if (cached) {
          return { items: JSON.parse(cached) as Item[], source: 'cache' };
        }
        throw new Error('Sin red y sin caché disponible');
      }
    },
    staleTime: 1000 * 60 * 5,
  });
}

// ─── useItemById ───────────────────────────────────────────────────────────────
export function useItemById(id: number | string | undefined) {
  return useQuery({
    queryKey: [...ITEMS_QUERY_KEY, id],
    queryFn: () => fetchItemById(id!),
    enabled: id !== undefined,
  });
}

// ─── useCreateItem ─────────────────────────────────────────────────────────────
export function useCreateItem() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (payload: Omit<Item, 'id'>) => createItem(payload),
    onSuccess: async (createdItem, variables) => {
      const current = queryClient.getQueryData<ItemsWithSource>(ITEMS_QUERY_KEY);
      const item: Item = {
        ...variables,
        ...createdItem,
        id: Date.now(),
      };
      const nextItems = [item, ...(current?.items ?? [])];
      const nextData: ItemsWithSource = {
        items: nextItems,
        source: current?.source ?? 'network',
      };
      queryClient.setQueryData(ITEMS_QUERY_KEY, nextData);
      await AsyncStorage.setItem(CACHE_KEY, JSON.stringify(nextItems));
      const localItemsJson = await AsyncStorage.getItem(LOCAL_ITEMS_KEY);
      const localItems = localItemsJson ? JSON.parse(localItemsJson) as Item[] : [];
      await AsyncStorage.setItem(LOCAL_ITEMS_KEY, JSON.stringify([item, ...localItems]));
    },
  });
}

// ─── useUpdateItem ─────────────────────────────────────────────────────────────
export function useUpdateItem() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, ...payload }: { id: number | string } & Partial<Omit<Item, 'id'>>) =>
      updateItem(id, payload),
    onSuccess: (_data, variables) => {
      queryClient.invalidateQueries({ queryKey: ITEMS_QUERY_KEY });
      queryClient.invalidateQueries({ queryKey: [...ITEMS_QUERY_KEY, variables.id] });
    },
  });
}
