// ============================================
// TYPES — Semana 02
// Define aquí la interfaz de tu dominio
// ============================================

export type Sunlight = 'Sol pleno' | 'Sombra parcial' | 'Sombra total';

export interface Item {
  id: string;
  name: string;
  category: string;
  price: number;
  stock: number;
  sunlight: Sunlight;
}
