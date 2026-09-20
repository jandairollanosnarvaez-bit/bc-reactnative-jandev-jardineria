// src/schemas/gardenServiceSchema.ts
// Schema Zod para el formulario de servicio de jardinería.
// Usado tanto en CreateScreen como en EditScreen.

import { z } from 'zod';
import { CATEGORIES } from '../services/api';

export const gardenServiceSchema = z.object({
  name: z
    .string()
    .min(1, 'El nombre es requerido')
    .max(80, 'Máx. 80 caracteres'),

  category: z.enum(CATEGORIES, {
    message: 'Selecciona una categoría',
  }),

  price: z.coerce
    .number({ message: 'El precio debe ser un número' })
    .positive('El precio debe ser mayor que 0'),

  durationMinutes: z.coerce
    .number({ message: 'La duración debe ser un número' })
    .int('Debe ser un número entero de minutos')
    .positive('La duración debe ser mayor que 0'),

  subtitle: z
    .string()
    .max(500, 'Máx. 500 caracteres')
    .optional()
    .or(z.literal('')),
});

// ============================================================
// TIPOS — se infieren automáticamente, sin interfaz duplicada
// ============================================================
// Como `price` y `durationMinutes` usan z.coerce.number(), el tipo de
// ENTRADA (lo que React Hook Form maneja mientras el usuario escribe)
// difiere del tipo de SALIDA (ya coercionado a number, lo que recibe
// onSubmit). Por eso useForm se tipa con ambos genéricos por separado.

export type GardenServiceFormInput = z.input<typeof gardenServiceSchema>;
export type GardenServiceFormData = z.output<typeof gardenServiceSchema>;
