// ============================================================
// MOCK DATA — src/data/mockData.ts
// ============================================================
// Dominio: Empresa de Jardinería
// Entidad: GardenService
// ============================================================

import { GardenService } from '../types';

export const MOCK_ITEMS: GardenService[] = [
  {
    id: '1',
    name: 'Poda de árboles',
    subtitle: 'Poda formativa y de mantenimiento para árboles y arbustos',
    imageUri: 'https://picsum.photos/seed/poda/300/200',
    category: 'Mantenimiento',
    price: 45000,
    durationMinutes: 90,
  },
  {
    id: '2',
    name: 'Diseño de jardines',
    subtitle: 'Diseño personalizado de espacios verdes residenciales',
    imageUri: 'https://picsum.photos/seed/diseno/300/200',
    category: 'Diseño',
    price: 180000,
    durationMinutes: 240,
  },
  {
    id: '3',
    name: 'Sistema de riego automático',
    subtitle: 'Instalación de riego por goteo o aspersión',
    imageUri: 'https://picsum.photos/seed/riego/300/200',
    category: 'Riego',
    price: 220000,
    durationMinutes: 180,
  },
  {
    id: '4',
    name: 'Corte de césped',
    subtitle: 'Corte, bordeado y recolección de residuos',
    imageUri: 'https://picsum.photos/seed/cesped/300/200',
    category: 'Mantenimiento',
    price: 30000,
    durationMinutes: 60,
  },
  {
    id: '5',
    name: 'Fertilización y abono',
    subtitle: 'Aplicación de fertilizantes orgánicos y control de plagas',
    imageUri: 'https://picsum.photos/seed/fertilizacion/300/200',
    category: 'Cuidado',
    price: 55000,
    durationMinutes: 45,
  },
];
