# Proyecto Semana 09 — Animaciones Básicas

Aplicación de una empresa de jardinería para gestionar clientes, trabajadores, horarios y servicios con animaciones fluidas usando `Animated API` y `LayoutAnimation`.

---

## 🎯 Objetivo

Crear una app tipo dashboard de servicios de jardinería donde el usuario pueda ver los trabajos programados, revisar el progreso de cada cliente y navegar al detalle del servicio. Se integran animaciones funcionales que mejoran la navegación y la percepción visual del estado del trabajo.

---

## 📋 Dominio Implementado

**Dominio**: Empresa de jardinería

**Contexto**:
- Clientes con jardines, viviendas o espacios corporativos
- Trabajadores asignados a cada servicio
- Horarios y servicios programados
- Progreso de cada intervención para reforzar la experiencia del usuario

---

## ✅ Animaciones implementadas

### 1. Entrada suave en `DetailScreen`

Cuando se abre el detalle de un servicio, el contenido aparece con:
- `opacity: 0 → 1`
- `translateY: 30 → 0`
- duración: `500ms`

Se usa `Animated.parallel` para animar la tarjeta de detalle de forma simultánea.

### 2. Feedback táctil en `AnimatedCard`

Cada tarjeta de servicio comprime su escala al presionarse:
- `scale: 1 → 0.95` en `onPressIn`
- `scale: 0.95 → 1` en `onPressOut`

Se implementa con `Animated.spring` para dar un efecto natural y con rebote.

### 3. Barra de progreso en `ProgressBar`

La barra refleja el porcentaje realizado del trabajo de jardinería:
- ancho animado con `interpolate` desde `0%` hasta `100%`
- color animado con cambio de rojo a amarillo a verde

Esto se usa para mostrar progreso del servicio o mantenimiento.

### 4. Entrada en cascada en `HomeScreen`

Los servicios aparecen con un efecto escalonado usando `Animated.stagger(80, [...])` para generar una transición visual suave al cargar la lista.

### 5. LayoutAnimation al agregar o eliminar servicios

Cuando se añade o elimina una tarea del listado, se dispara `LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut)` para animar la reordenación de la lista.

---

## 🧩 Adaptación del dominio

La app representa una empresa de jardinería con estas entidades:
- Clientes: viviendas, oficinas o propiedades con servicio programado
- Trabajadores: personal asignado a la atención
- Horarios: días y horas de ejecución
- Servicios: mantenimiento, poda, fertilización, riego, control de maleza

En la pantalla principal se listan los trabajos activos y se muestra un resumen de cada servicio. En detalle se muestran los datos importantes del trabajo para el cliente y la operación.

---

## 🚀 Cómo ejecutar

```bash
cd starter
pnpm install
pnpm start
```

Escanea el QR con Expo Go o ejecuta la app en un emulador usando `i` o `a`.

---

## 🛠️ Resultado esperado

1. App funcional con diseño de empresa de jardinería
2. Cinco comportamientos animados implementados
3. Uso correcto de `useNativeDriver` para animaciones nativas
4. Experiencia coherente con clientes, trabajadores, horarios y servicios

---

## 📌 Nota

El proyecto fue adaptado al dominio de jardinería, no al dominio genérico del starter, para que la experiencia refleje el caso de negocio real de una empresa de mantenimiento y cuidado del jardín.
