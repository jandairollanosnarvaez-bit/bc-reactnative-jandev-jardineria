// src/types/index.ts
// Dominio: Empresa de Jardinería
// Entidad: GardenService — misma entidad usada en las semanas 01, 02, 04 y 06.

export interface GardenService {
  id: string | number;
  name: string; // ej: "Poda de árboles"
  subtitle: string; // descripción corta del servicio
  category: string; // "Mantenimiento" | "Diseño" | "Riego" | "Cuidado"
  price: number; // precio en pesos
  durationMinutes: number; // duración estimada del servicio
}

// ============================================================
// PAYLOAD DE CREACIÓN
// ============================================================
// Lo que se envía en el POST para crear un nuevo servicio.
// El servidor asigna el `id`.

export type CreateGardenServicePayload = Omit<GardenService, 'id'>;
