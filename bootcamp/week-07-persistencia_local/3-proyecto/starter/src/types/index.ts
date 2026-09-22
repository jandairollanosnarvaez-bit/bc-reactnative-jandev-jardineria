// src/types/index.ts
// Tipos globales del proyecto.
// Modelo adaptado a solicitudes de una empresa de jardinería.

export interface Item {
  id: number;
  title: string;
  body: string;
  userId: number;
  clientName: string;
  service: string;
  worker: string;
  status: 'pendiente' | 'programado' | 'completado';
}

// Tipo para el estado offline de la lista
export interface ItemsWithSource {
  items: Item[];
  source: 'network' | 'cache';
}
