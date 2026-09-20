# Proyecto Semana 06 — Formularios con React Hook Form + Zod

## Dominio: Empresa de Jardinería

App React Native (Expo) con formularios **Create** y **Edit** validados con **React Hook Form + Zod**, sobre la misma entidad `GardenService` usada en las semanas anteriores de este bootcamp.

---

## Entidad y schema

```ts
interface GardenService {
  id: number;
  name: string;
  subtitle: string;
  category: string;
  price: number;
  durationMinutes: number;
}
```

El schema Zod (`src/schemas/gardenServiceSchema.ts`) valida:

| Campo | Regla |
|---|---|
| `name` | string, requerido, máx. 80 caracteres |
| `category` | `z.enum(['Mantenimiento','Diseño','Riego','Cuidado'])` |
| `price` | `z.coerce.number()`, debe ser mayor que 0 |
| `durationMinutes` | `z.coerce.number().int()`, debe ser mayor que 0 |
| `subtitle` | string opcional, máx. 500 caracteres |

### Nota técnica: `z.input` vs `z.output`

Como `price` y `durationMinutes` usan `z.coerce.number()`, el tipo de **entrada** (lo que React Hook Form maneja mientras el usuario escribe, antes de convertir) difiere del tipo de **salida** (ya convertido a `number`, lo que recibe `onSubmit`). Por eso `useForm` se tipa con los dos genéros:

```ts
useForm<GardenServiceFormInput, unknown, GardenServiceFormData>({
  resolver: zodResolver(gardenServiceSchema),
  defaultValues: { name: '', category: 'Mantenimiento', price: 0, durationMinutes: 30, subtitle: '' },
});
```

Este es el patrón recomendado por React Hook Form 7 + Zod 4 para campos con coerción.

---

## API

Misma estrategia que la semana 05: **JSONPlaceholder** (`/posts` como proxy) con el mapper `mapPostToGardenService` en `src/services/api.ts`. `POST`/`PUT` no persisten realmente en JSONPlaceholder — comportamiento esperado y documentado, no un bug.

---

## Arquitectura

```
src/
├── services/api.ts             # Axios + mapper de JSONPlaceholder
├── schemas/gardenServiceSchema.ts
├── components/
│   ├── FormField.tsx            # Controller + TextInput + error (reutilizable)
│   └── CategoryField.tsx        # Controller + chips de categoría
├── hooks/useItems.ts             # useItems, useItemById, useCreateItem, useUpdateItem
├── navigation/                   # Stack: Home → Create (modal) / Edit (push)
├── screens/
│   ├── HomeScreen.tsx             # Lista con pull-to-refresh
│   ├── CreateScreen.tsx           # useForm + zodResolver + useCreateItem
│   └── EditScreen.tsx             # useItemById + reset() + useUpdateItem
├── types/index.ts
└── theme/index.ts
```

## El componente `FormField`

Encapsula `Controller` + `TextInput` + mensaje de error, genérico sobre cualquier `Control<T>` de React Hook Form:

```tsx
<FormField
  control={control}
  name="name"
  label="Nombre *"
  placeholder="Ej: Poda de setos"
  errorMessage={errors.name?.message}
/>
```

## El componente `CategoryField`

Muestra que `Controller` no está limitado a `TextInput`: envuelve un grupo de chips seleccionables, demostrando el patrón `field.value` / `field.onChange` con cualquier componente controlado.

## El patrón de `EditScreen`: `reset()` + `useEffect`

```tsx
const { data: item } = useItemById(id);
const { reset } = useForm<GardenServiceFormInput, unknown, GardenServiceFormData>({ ... });

useEffect(() => {
  if (item) {
    reset({
      name: item.name,
      category: item.category as GardenServiceFormData['category'],
      price: item.price,
      durationMinutes: item.durationMinutes,
      subtitle: item.subtitle ?? '',
    });
  }
}, [item, reset]);
```

---

## Requisitos funcionales cumplidos

- [x] `useForm` + `Controller` en `FormField` y `CategoryField`
- [x] Schema Zod tipado (`z.object`, `z.string`, `z.coerce.number`, `z.enum`)
- [x] `zodResolver` conectando Zod con React Hook Form
- [x] Mensajes de error inline bajo cada campo (`errors.<campo>?.message`)
- [x] `EditScreen` con `defaultValues` cargados desde la API vía `reset()` + `useEffect`
- [x] `FormField` reutilizable en `CreateScreen` y `EditScreen`
- [x] `isDirty` deshabilita "Guardar cambios" hasta que el usuario modifique algo
- [x] `isSubmitting` / `isPending` deshabilitan el botón y muestran `ActivityIndicator`

---

## Cómo ejecutar

```bash
pnpm install
pnpm start
```

## Evidencia a capturar

1. `HomeScreen` con el catálogo cargado
2. `CreateScreen` con un error de validación visible (ej. precio en 0 o nombre vacío)
3. `CreateScreen` enviado con éxito (botón en estado `isSubmitting`)
4. `EditScreen` recién abierto, mostrando los campos ya rellenados desde la API
5. `EditScreen` con el botón "Guardar cambios" deshabilitado antes de modificar nada (`isDirty === false`)
