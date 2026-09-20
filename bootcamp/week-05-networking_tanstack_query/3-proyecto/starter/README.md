# Proyecto Semana 05 — Networking y TanStack Query v5

## Dominio: Empresa de Jardinería

App React Native (Expo) que consume una API REST con **Axios** y **TanStack Query v5**, aplicada al mismo dominio de las semanas anteriores: catálogo de servicios de una empresa de jardinería (`GardenService`).

---

## API usada

**JSONPlaceholder** (`https://jsonplaceholder.typicode.com`), usando `/posts` como proxy, tal como sugiere el README original de la semana.

Como JSONPlaceholder no tiene campos de jardinería, cada `post` se transforma en un `GardenService` con un mapper determinístico (`mapPostToGardenService` en `src/services/api.ts`):

| Campo JSONPlaceholder | Campo `GardenService` | Cómo se deriva |
|---|---|---|
| `id` | `id` | igual |
| `title` | `name` | capitalizado |
| `body` | `subtitle` | saltos de línea reemplazados por espacios |
| — | `category` | `['Mantenimiento','Diseño','Riego','Cuidado'][id % 4]` |
| — | `price` | `20000 + (id % 10) * 15000` |
| — | `durationMinutes` | `30 + (id % 6) * 15` |

Esto mantiene los datos consistentes entre renders (mismo `id` → mismos valores derivados) sin necesitar una API propia.

### ⚠️ Limitación conocida

JSONPlaceholder **simula** el `POST` (responde `201` con un id nuevo) pero **no persiste** el registro: un `GET` posterior a `/posts` no lo incluirá. Por eso, tras crear un servicio nuevo y volver al listado, es posible que no lo veas reflejado — es un comportamiento esperado de esta API de práctica, no un bug del código. Para persistencia real, se puede reemplazar `API_BASE_URL` en `src/services/api.ts` por un endpoint propio en [MockAPI.io](https://mockapi.io) con los mismos campos (`name`, `subtitle`, `category`, `price`, `durationMinutes`).

---

## Entidad: `GardenService`

```ts
interface GardenService {
  id: string | number;
  name: string;
  subtitle: string;
  category: string;
  price: number;
  durationMinutes: number;
}
```

---

## Arquitectura

```
src/
├── services/api.ts       # Instancia Axios + mapper de JSONPlaceholder
├── hooks/useItems.ts      # useItems, useItemById, useCreateItem, useDeleteItem
├── navigation/            # Stack: Home → Detail / Create
├── screens/
│   ├── HomeScreen.tsx      # Lista con useQuery + pull-to-refresh
│   ├── DetailScreen.tsx    # Detalle con useItemById
│   └── CreateScreen.tsx    # Formulario con useMutation
├── types/index.ts
└── theme/index.ts
```

## Hooks de TanStack Query (`src/hooks/useItems.ts`)

| Hook | Qué hace |
|---|---|
| `useItems()` | `useQuery` — trae y mapea el catálogo (`GET /posts?_limit=15`) |
| `useItemById(id)` | `useQuery` — trae y mapea un servicio (`GET /posts/:id`), `enabled: !!id` |
| `useCreateItem()` | `useMutation` — `POST /posts`, invalida `SERVICES_QUERY_KEY` en `onSuccess` |
| `useDeleteItem()` | `useMutation` — `DELETE /posts/:id`, invalida el caché |

---

## Requisitos funcionales cumplidos

- [x] `HomeScreen` con `FlatList` cargada desde la API con `useQuery`
- [x] `DetailScreen` mostrando todos los campos del servicio (nombre, descripción, categoría, precio, duración)
- [x] `CreateScreen` con formulario (nombre, categoría con chips, precio, duración, descripción) que envía `POST` con `useMutation`
- [x] Pull-to-refresh: `onRefresh={refetch}` + `refreshing={isFetching && !isLoading}`
- [x] Estado de carga: `ActivityIndicator` mientras `isLoading === true`
- [x] Estado de error: mensaje + botón "Reintentar" cuando `isError === true`
- [x] Estado vacío: `ListEmptyComponent` cuando `data.length === 0`
- [x] `invalidateQueries` en `onSuccess` de `useCreateItem`

---

## Cómo ejecutar

```bash
pnpm install
pnpm start
```

Escanea el QR con Expo Go o presiona `i` / `a` para simulador iOS/Android.

## Evidencia a capturar

1. `HomeScreen` con el catálogo cargado (estado de éxito)
2. `HomeScreen` en estado de carga (recarga la app o desconecta la red brevemente)
3. `HomeScreen` en estado de error (desactiva el WiFi y pulsa "Reintentar")
4. `DetailScreen` mostrando los 4 campos del servicio
5. `CreateScreen` con el formulario lleno y el estado `isPending` del botón
