// src/hooks/usePreferences.ts
// Preferencias persistidas con AsyncStorage para ser compatibles con Expo Go.
import { useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

// ─── Claves de preferencias (evitar strings sueltos) ─────────────────────────
const PREF_KEYS = {
  SORT_ORDER:   'pref_sortOrder',
  COMPACT_MODE: 'pref_compactMode',
  ITEMS_PER_PAGE: 'pref_itemsPerPage',
} as const;

// ─── Tipo de los valores de sortOrder ─────────────────────────────────────────
export type SortOrder = 'asc' | 'desc';

// ─── Hook principal ────────────────────────────────────────────────────────────
export function usePreferences() {
  const [sortOrder, setSortOrderState] = useState<SortOrder>('asc');
  const [compactMode, setCompactModeState] = useState(false);
  const [itemsPerPage, setItemsPerPageState] = useState(10);

  useEffect(() => {
    AsyncStorage.multiGet([
      PREF_KEYS.SORT_ORDER,
      PREF_KEYS.COMPACT_MODE,
      PREF_KEYS.ITEMS_PER_PAGE,
    ]).then(([storedSortOrder, storedCompactMode, storedItemsPerPage]) => {
      if (storedSortOrder[1] === 'asc' || storedSortOrder[1] === 'desc') {
        setSortOrderState(storedSortOrder[1]);
      }
      if (storedCompactMode[1] !== null) {
        setCompactModeState(storedCompactMode[1] === 'true');
      }
      if (storedItemsPerPage[1] !== null) {
        const parsedItemsPerPage = Number(storedItemsPerPage[1]);
        if ([5, 10, 20].includes(parsedItemsPerPage)) {
          setItemsPerPageState(parsedItemsPerPage);
        }
      }
    });
  }, []);

  function setSortOrder(value: SortOrder): void {
    setSortOrderState(value);
    void AsyncStorage.setItem(PREF_KEYS.SORT_ORDER, value);
  }

  function setCompactMode(value: boolean): void {
    setCompactModeState(value);
    void AsyncStorage.setItem(PREF_KEYS.COMPACT_MODE, String(value));
  }

  function setItemsPerPage(value: number): void {
    setItemsPerPageState(value);
    void AsyncStorage.setItem(PREF_KEYS.ITEMS_PER_PAGE, String(value));
  }

  return {
    sortOrder,
    setSortOrder,
    compactMode,
    setCompactMode,
    itemsPerPage,
    setItemsPerPage,
  };
}
