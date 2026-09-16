// src/types/index.ts
// Dominio: Empresa de Jardinería
// Entidad: GardenService (servicio ofrecido por la empresa)
// Misma entidad usada en las semanas 01-02 y en la API de la semana 06.

export interface GardenService {
  id: string;
  name: string;
  subtitle: string;
  category: string;
  price: number;
  durationMinutes: number;
}
