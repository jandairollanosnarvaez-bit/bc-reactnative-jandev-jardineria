// src/schemas/itemSchema.ts
// Schema Zod para validar el formulario de creación/edición.
// Campos adaptados a solicitudes de una empresa de jardinería.

import { z } from 'zod';

export const itemSchema = z.object({
  title: z
    .string()
    .min(1, 'El nombre no puede estar vacío')
    .max(80, 'Máximo 80 caracteres'),
  body: z
    .string()
    .max(500, 'Máximo 500 caracteres')
    .optional()
    .or(z.literal('')),
  service: z.string().min(1, 'El servicio es requerido').max(80, 'Máximo 80 caracteres'),
  worker: z.string().min(1, 'El trabajador es requerido').max(80, 'Máximo 80 caracteres'),
});

// El tipo se infiere del schema — no duplicar con interface manual
export type ItemFormData = z.infer<typeof itemSchema>;
