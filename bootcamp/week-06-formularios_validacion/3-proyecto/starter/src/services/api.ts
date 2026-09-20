// src/services/api.ts — Instancia centralizada de Axios
// Dominio: Empresa de Jardinería.
//
// API de práctica: JSONPlaceholder, usando /posts como proxy (misma
// estrategia que la semana 05). Cada "post" se mapea a un GardenService
// con mapPostToGardenService(), de forma determinística según su id.
//
// Nota: JSONPlaceholder simula POST/PUT (responde 200/201 con los datos
// enviados) pero no persiste el registro — un GET posterior no reflejará
// el cambio. Es una limitación conocida y aceptada de esta API de
// práctica. Para persistencia real, reemplaza API_BASE_URL por un
// endpoint propio en MockAPI.io con los mismos campos.

import axios from 'axios';
import type { GardenService } from '../types';

export const apiClient = axios.create({
  baseURL: process.env.EXPO_PUBLIC_API_URL ?? 'https://jsonplaceholder.typicode.com',
  timeout: 10_000,
  headers: { 'Content-Type': 'application/json' },
});

// Interceptor global de errores
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (__DEV__) {
      console.error('[API error]', error.response?.status, error.config?.url);
    }
    return Promise.reject(error);
  },
);

// ============================================================
// MAPPER: JSONPlaceholder Post → GardenService
// ============================================================

interface JsonPlaceholderPost {
  userId: number;
  id: number;
  title: string;
  body: string;
}

export const CATEGORIES = ['Mantenimiento', 'Diseño', 'Riego', 'Cuidado'] as const;

function capitalize(text: string): string {
  return text.charAt(0).toUpperCase() + text.slice(1);
}

export function mapPostToGardenService(post: JsonPlaceholderPost): GardenService {
  return {
    id: post.id,
    name: capitalize(post.title),
    subtitle: post.body.replace(/\n/g, ' '),
    category: CATEGORIES[post.id % CATEGORIES.length]!,
    price: 20000 + (post.id % 10) * 15000,
    durationMinutes: 30 + (post.id % 6) * 15,
  };
}
