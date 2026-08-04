// ============================================================
// TYPES — src/types/index.ts
// ============================================================
// Dominio: Empresa de Jardinería
// Entidad: GardenService (servicio ofrecido por la empresa)
// ============================================================

export interface GardenService {
  id: string;
  name: string; // ej: "Poda de árboles"
  imageUri: string;
  category: string; // ej: "Mantenimiento", "Diseño", "Riego"
  price: number; // precio en la moneda local, ej: 45000
  durationMinutes: number; // duración estimada del servicio
  subtitle: string; // descripción corta, ej: "Ideal para jardines medianos"
}
