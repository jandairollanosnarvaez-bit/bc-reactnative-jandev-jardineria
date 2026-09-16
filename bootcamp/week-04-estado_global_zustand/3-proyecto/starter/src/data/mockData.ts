// src/data/mockData.ts
// Dominio: Empresa de Jardinería
// Entidad: GardenService
// Mismos datos usados en la semana 01/02 para mantener coherencia del dominio.

import type { GardenService } from '../types';

export const ITEMS: GardenService[] = [
  {
    id: '1',
    name: 'Poda de árboles',
    subtitle: 'Poda formativa y de mantenimiento para árboles y arbustos',
    category: 'Mantenimiento',
    price: 45000,
    durationMinutes: 90,
  },
  {
    id: '2',
    name: 'Diseño de jardines',
    subtitle: 'Diseño personalizado de espacios verdes residenciales',
    category: 'Diseño',
    price: 180000,
    durationMinutes: 240,
  },
  {
    id: '3',
    name: 'Sistema de riego automático',
    subtitle: 'Instalación de riego por goteo o aspersión',
    category: 'Riego',
    price: 220000,
    durationMinutes: 180,
  },
  {
    id: '4',
    name: 'Corte de césped',
    subtitle: 'Corte, bordeado y recolección de residuos',
    category: 'Mantenimiento',
    price: 30000,
    durationMinutes: 60,
  },
  {
    id: '5',
    name: 'Fertilización y abono',
    subtitle: 'Aplicación de fertilizantes orgánicos y control de plagas',
    category: 'Cuidado',
    price: 55000,
    durationMinutes: 45,
  },
  {
    id: '6',
    name: 'Control de plagas',
    subtitle: 'Fumigación segura para plagas comunes de jardín',
    category: 'Cuidado',
    price: 65000,
    durationMinutes: 50,
  },
];
