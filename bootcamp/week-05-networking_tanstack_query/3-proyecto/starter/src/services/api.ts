// src/services/api.ts
// Instancia Axios centralizada para el proyecto.
// Dominio: Empresa de Jardinería.
//
// API de práctica: JSONPlaceholder, usando /posts como proxy (tal como
// sugiere el README de la semana). JSONPlaceholder no tiene campos de
// jardinería, así que mapeamos cada "post" a un GardenService con
// mapPostToGardenService() más abajo.
//
// Nota: JSONPlaceholder simula el POST (responde 201 con un id nuevo)
// pero NO persiste el registro — un GET posterior a /posts no lo incluirá.
// Es una limitación conocida y aceptada de esta API de práctica; para una
// persistencia real, reemplaza API_BASE_URL por un endpoint propio en
// MockAPI.io con los mismos campos (name, subtitle, category, price,
// durationMinutes) y elimina la simulación de mapPostToGardenService.

import axios from 'axios';
import type { GardenService } from '../types';

const API_BASE_URL =
  process.env.EXPO_PUBLIC_API_URL ?? 'https://jsonplaceholder.typicode.com';

export const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10_000,
  headers: {
    'Content-Type': 'application/json',
    Accept: 'application/json',
  },
});

// ============================================================
// INTERCEPTOR DE RESPUESTA — manejo global de errores
// ============================================================
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (__DEV__) {
      console.error('[API Error]', error.response?.status, error.config?.url);
    }
    return Promise.reject(error);
  },
);

// ============================================================
// MAPPER: JSONPlaceholder Post → GardenService
// ============================================================
// JSONPlaceholder solo tiene { userId, id, title, body }. Derivamos
// category/price/durationMinutes de forma determinística a partir del
// id, para que cada servicio se vea consistente entre renders.

interface JsonPlaceholderPost {
  userId: number;
  id: number;
  title: string;
  body: string;
}

const CATEGORIES = ['Mantenimiento', 'Diseño', 'Riego', 'Cuidado'] as const;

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
