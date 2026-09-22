# Proyecto de autenticación — Empresa de jardinería

Este proyecto es una app móvil con autenticación JWT desarrollada en React Native + Expo. Está adaptada a un caso real de una empresa de jardinería que gestiona clientes, servicios, trabajadores y agenda de tareas.

## 🎯 Objetivo

La app permite:
- iniciar sesión
- registrarse
- mantener la sesión activa
- acceder a un dashboard de jardinería
- ver información del perfil del usuario autenticado
- cerrar sesión de forma segura

## 🏡 Dominio aplicado

La aplicación simula una empresa de jardinería con estas áreas:

- Servicios ofertados
- Clientes activos
- Equipo de trabajo (workers)
- Agenda de citas y tareas (schedules)
- Perfil del usuario con información operativa

La pantalla principal no es genérica, sino que está pensada para un negocio de mantenimiento y diseño de jardines.

---

## 🧩 Arquitectura del proyecto

### Estructura principal

```bash
starter/
├── App.tsx
├── app.json
├── package.json
├── tsconfig.json
├── README.md
└── src/
    ├── components/
    │   └── FormField.tsx
    ├── navigation/
    │   ├── AppNavigator.tsx
    │   ├── AuthNavigator.tsx
    │   ├── RootNavigator.tsx
    │   └── types.ts
    ├── schemas/
    │   └── authSchema.ts
    ├── screens/
    │   ├── HomeScreen.tsx
    │   ├── LoginScreen.tsx
    │   ├── ProfileScreen.tsx
    │   └── RegisterScreen.tsx
    ├── services/
    │   ├── api.ts
    │   ├── authService.ts
    │   └── tokenService.ts
    ├── stores/
    │   └── authStore.ts
    ├── theme/
    │   └── index.ts
    └── types/
        └── index.ts
```

---

## 🔐 Autenticación

La autenticación se gestiona con:
- React Hook Form
- Zod
- Zustand
- SecureStore
- Axios

### Flujo

1. El usuario entra sus credenciales en LoginScreen.
2. Se valida el formulario con Zod.
3. Se llama al store `login()`.
4. El store llama al servicio `authService.login()`.
5. La API responde con `accessToken` y `refreshToken`.
6. Los tokens se guardan en SecureStore.
7. El estado `isAuthenticated` pasa a `true`.
8. La navegación cambia automáticamente a la app autenticada.

## 🛡️ SecureStore

Los tokens no se guardan en AsyncStorage ni en almacenamiento local plano. Se usan `expo-secure-store` para guardar:
- access token
- refresh token

Esto es importante para no exponer información sensible en almacenamiento inseguro.

---

## 🗂️ Store Zustand

En `authStore.ts` se gestiona el estado global de autenticación:
- `user`
- `isAuthenticated`
- `isLoading`
- `error`

Actions:
- `login()`
- `register()`
- `logout()`
- `refreshTokens()`
- `clearError()`

La sesión se persiste parcialmente con Zustand, aunque los tokens reales se mantienen en SecureStore.

---

## 🌿 Pantalla Home

La pantalla Home está customizada para una empresa de jardinería y muestra:
- servicios destacados
- clientes activos
- equipo de trabajo
- agenda de citas

Esto se mantiene en un dashboard visual con cards y secciones claras.

---

## 👤 Pantalla Profile

La pantalla de perfil está pensada para el usuario de la empresa.

Muestra información útil para negocio de jardinería, como:
- nombre full del usuario
- email
- rol
- plan
- clientes gestionados
- trabajos activos
- agenda semanal
- opción de cerrar sesión

---

## 🔄 Interceptor Axios

El archivo `services/api.ts` contiene un interceptor que:
- añade el token Bearer a cada petición
- detecta errores 401
- intenta refrescar tokens
- reintenta la llamada original

Esto mejora la experiencia y evita que la sesión termine de forma abrupta.

---

## 📡 API utilizada

Se trabaja con DummyJSON para autenticación:

- `POST https://dummyjson.com/auth/login`
- `POST https://dummyjson.com/auth/refresh`
- `GET https://dummyjson.com/auth/me`

### Credenciales de prueba

```txt
username: emilys
password: emilyspass
```

---

## ✅ Validación recomendada

Para comprobar que todo está bien, revisa lo siguiente:

### Login
- Con usuario y contraseña válidos, entra a la app.
- Se activa la sesión.
- La navegación cambia a la app autenticada.

### Registro
- Rellena username, email, contraseña y confirmación.
- Debe validarse correctamente.
- Si todo es correcto, se entra directamente a la app.

### Home
- Debe verse contenido relacionado con jardinería.
- Debe existir una sección de servicios, clientes y agenda.

### Perfil
- Debe mostrar datos del usuario y del negocio.
- Debe haber botón “Cerrar sesión”.

### Logout
- Debe limpiar tokens.
- Debe volver a la pantalla de login.

### TypeScript
- Debe compilar sin errores.

---

## ▶️ Cómo ejecutar

Desde la carpeta `starter`:

```bash
pnpm install
pnpm start
```

Después puedes abrir la app en Expo Go o emulador.

---

## 🧪 Verificación final

Puedes comprobar que todo funciona ejecutando:

```bash
pnpm exec tsc --noEmit
```

Si no hay errores, la base del proyecto está en buen estado.

---

## Resumen

Este proyecto cumple con el objetivo de la semana 08: autenticación JWT completa con una aplicación móvil realista, adaptada a un caso empresarial concreto de jardinería, con clientes, workers y schedules.
