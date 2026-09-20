// src/navigation/types.ts
// Tipado del stack de navegación. Dominio: Empresa de Jardinería.

export type RootStackParamList = {
  Home:   undefined;
  Create: undefined;
  Edit:   { id: number | string; name: string };
};
