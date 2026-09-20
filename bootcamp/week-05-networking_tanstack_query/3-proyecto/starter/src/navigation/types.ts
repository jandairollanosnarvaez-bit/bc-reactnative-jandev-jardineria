// src/navigation/types.ts
// Tipos de los parámetros de navegación del proyecto.
// Dominio: Empresa de Jardinería

export type RootStackParamList = {
  // Catálogo de servicios
  Home: undefined;
  // Detalle — recibe el id y nombre para el header
  Detail: { id: string | number; name: string };
  // Formulario de creación
  Create: undefined;
};
