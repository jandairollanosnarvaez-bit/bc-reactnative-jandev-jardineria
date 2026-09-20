// src/types/index.ts
// Dominio: Empresa de Jardinería
// Entidad: GardenService — misma entidad usada en las semanas 01, 02, 04, 05 y 06.

export interface GardenService {
  id: number;
  name: string; // ej: "Poda de árboles"
  subtitle: string; // descripción corta del servicio
  category: string; // "Mantenimiento" | "Diseño" | "Riego" | "Cuidado"
  price: number; // precio en pesos
  durationMinutes: number; // duración estimada del servicio
}

// Payload para crear un servicio nuevo (sin id — lo asigna el servidor)
export type CreateGardenServicePayload = Omit<GardenService, 'id'>;

// Payload para actualizar (id requerido + campos editables)
export type UpdateGardenServicePayload = GardenService;
