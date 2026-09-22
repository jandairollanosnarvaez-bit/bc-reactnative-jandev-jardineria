// src/services/api.ts
import axios from 'axios';
import type { Item } from '../types';

// JSONPlaceholder como backend de práctica
const api = axios.create({
  baseURL: 'https://jsonplaceholder.typicode.com',
  timeout: 8000,
  headers: { 'Content-Type': 'application/json' },
});

export async function fetchItems(): Promise<Item[]> {
  const { data } = await api.get<Item[]>('/posts', { params: { _limit: 15 } });
  const clients = ['María López', 'Carlos Ramírez', 'Sofía Torres', 'Jorge Navarro', 'Laura Méndez'];
  const services = ['Poda de árboles', 'Mantenimiento de jardín', 'Diseño paisajístico'];
  const workers = ['Ana García', 'Luis Martínez', 'Marta Sánchez'];
  return data.map((item, index) => ({
    ...item,
    clientName: clients[index % clients.length],
    service: services[index % services.length],
    worker: workers[index % workers.length],
    status: (index % 3 === 0 ? 'programado' : index % 3 === 1 ? 'pendiente' : 'completado') as Item['status'],
  }));
}

export async function fetchItemById(id: number | string): Promise<Item> {
  const { data } = await api.get<Item>(`/posts/${id}`);
  return data;
}

export async function createItem(
  payload: Omit<Item, 'id'>,
): Promise<Item> {
  try {
    const { data } = await api.post<Item>('/posts', payload);
    return { ...payload, ...data, id: data.id || Date.now() };
  } catch {
    return { ...payload, id: Date.now() };
  }
}

export async function updateItem(
  id: number | string,
  payload: Partial<Omit<Item, 'id'>>,
): Promise<Item> {
  const { data } = await api.put<Item>(`/posts/${id}`, payload);
  return data;
}
