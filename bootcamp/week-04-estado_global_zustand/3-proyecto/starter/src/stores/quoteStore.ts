// src/stores/quoteStore.ts
// Store Zustand para gestionar los servicios que el cliente añade
// a su "solicitud de cotización" antes de contactar a la empresa.
// Dominio: Empresa de Jardinería.

import { create } from 'zustand';
import type { GardenService } from '../types';

interface QuoteStore {
  items: GardenService[];
  addItem: (item: GardenService) => void;
  removeItem: (id: string) => void;
  clearAll: () => void;
  isItemSaved: (id: string) => boolean;
  totalPrice: () => number;
}

export const useQuoteStore = create<QuoteStore>((set, get) => ({
  items: [],

  addItem: (item) => {
    const alreadySaved = get().items.some((i) => i.id === item.id);
    if (alreadySaved) return;
    set((state) => ({ items: [...state.items, item] }));
  },

  removeItem: (id) => {
    set((state) => ({ items: state.items.filter((i) => i.id !== id) }));
  },

  clearAll: () => {
    set({ items: [] });
  },

  isItemSaved: (id) => {
    return get().items.some((i) => i.id === id);
  },

  totalPrice: () => {
    return get().items.reduce((sum, item) => sum + item.price, 0);
  },
}));
