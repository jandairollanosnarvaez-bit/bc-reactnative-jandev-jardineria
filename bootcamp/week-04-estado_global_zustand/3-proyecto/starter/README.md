# Proyecto Semana 04 — Estado Global con Zustand

## Dominio: Empresa de Jardinería

App React Native (Expo) con **Tab + Stack Navigator** y **estado global Zustand**, aplicada al mismo dominio usado en las semanas anteriores de este bootcamp: una empresa de jardinería y su catálogo de servicios.

---

## Cómo se adaptó el dominio

| Genérico del template | Adaptado a Jardinería |
|---|---|
| Pestaña Items (Home) | **Servicios** — catálogo de servicios de jardinería (`ITEMS`) |
| Store Zustand | **`useQuoteStore`** — servicios añadidos a una solicitud de cotización |
| Pestaña Guardados | **Cotización** — lista de servicios que el cliente quiere cotizar, con total estimado |
| Entidad (`Item`) | **`GardenService`** — misma entidad usada en la API de la semana 06 (name, category, price, durationMinutes) |

---

## Entidad: `GardenService`

```ts
interface GardenService {
  id: string;
  name: string;            // ej: "Poda de árboles"
  subtitle: string;        // descripción corta
  category: string;        // "Mantenimiento" | "Diseño" | "Riego" | "Cuidado"
  price: number;           // precio en pesos
  durationMinutes: number; // duración estimada
}
```

El catálogo mock (`src/data/mockData.ts`) trae 6 servicios: poda de árboles, diseño de jardines, sistema de riego automático, corte de césped, fertilización y abono, y control de plagas.

---

## Store Zustand — `useQuoteStore`

Ubicado en `src/stores/quoteStore.ts`. Creado con `create<QuoteStore>()`, sin `any`.

| Acción / selector | Descripción |
|---|---|
| `items: GardenService[]` | Servicios agregados a la cotización |
| `addItem(item)` | Agrega un servicio, evitando duplicados |
| `removeItem(id)` | Elimina un servicio por id |
| `clearAll()` | Vacía la cotización completa |
| `isItemSaved(id)` | `true` si el servicio ya está en la cotización (usado en `DetailScreen` para el botón) |
| `totalPrice()` | Suma el precio de todos los servicios en la cotización |

Todas las pantallas leen el store con **selectores específicos** (`useQuoteStore((state) => state.items)`, etc.), nunca `useStore()` sin selector, para evitar re-renders innecesarios.

---

## Navegación

- **Tab Navigator** raíz con dos pestañas: `Servicios` (icono hoja) y `Cotización` (icono portapapeles), con badge dinámico que muestra `quoteCount` leído directamente del store — sin prop drilling.
- **Stack anidado** dentro de `Servicios`: `HomeList` (catálogo) → `HomeDetail` (detalle de un servicio), con params tipados (`id`, `name`) vía `HomeStackParamList`.

## Pantallas

- **`HomeScreen`** — lista el catálogo de servicios (`ServiceCard` con nombre, categoría y precio).
- **`DetailScreen`** — muestra precio, duración y categoría del servicio, y el botón **"Agregar a cotización" / "En mi cotización"** que lee y escribe el `quoteStore`.
- **`SavedScreen`** — pantalla "Cotización": lista los servicios elegidos, permite quitarlos uno a uno o limpiar todo, y muestra el total estimado.

---

## Cómo ejecutar

```bash
pnpm install
pnpm start
```

Luego escanea el QR con Expo Go o presiona `i` / `a` para simulador iOS/Android.

---

## Checklist de requisitos cumplidos

- [x] Tab Navigator con `Servicios` y `Cotización`
- [x] Stack anidado en `Servicios`: lista → detalle con params tipados
- [x] Store Zustand (`useQuoteStore`) con `addItem`, `removeItem`, `clearAll`, `isItemSaved`
- [x] Badge en tab actualizado en tiempo real desde el store
- [x] `DetailScreen` lee y escribe el store (botón Guardar/Quitar)
- [x] `create<QuoteStore>()` sin `any`
- [x] Selectores específicos en todas las pantallas
- [x] TypeScript sin errores de compilación

## Evidencia a capturar

1. `HomeScreen` mostrando el catálogo de servicios
2. `DetailScreen` con el botón en estado "Agregar" y luego en estado "En mi cotización"
3. `SavedScreen` con al menos dos servicios y el total calculado
4. El badge numérico en el tab "Cotización" reflejando el conteo
