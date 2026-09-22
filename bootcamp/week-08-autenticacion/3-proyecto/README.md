# Proyecto Semana 08 — Autenticación Completa con dominio Jardinería

## 🎯 Objetivo

Construir una aplicación móvil con autenticación JWT completa, adaptada al negocio de una empresa de jardinería que gestiona clientes, trabajadores y agenda de servicios.

Se implementa:
- Login y registro con React Hook Form + Zod
- Tokens guardados en SecureStore
- Zustand con persist para el estado de autenticación
- Navegación condicional entre login y app autenticada
- Interceptor de Axios con refresh automático en 401
- Adaptación visual al dominio de jardinería

---

## 🏡 Dominio aplicado: empresa de jardinería

La app simula una plataforma de gestión para una empresa de jardinería con las siguientes áreas:

- Clientes activos
- Servicios principales del negocio
- Equipo de trabajadores
- Agenda de citas y mantenimiento
- Perfil del usuario autenticado con plan y resumen operativo

La pantalla principal muestra un panel con servicios, clientes, equipo y agenda, y el perfil presenta información coherente con la gestión del negocio.

---

## 🧩 Implementación realizada

### Autenticación
- `LoginScreen` con validación de usuario y contraseña
- `RegisterScreen` con validación de email y confirmación de contraseña
- `authStore` con `login`, `register`, `logout` y `refreshTokens`
- Tokens almacenados solo en SecureStore
- Interceptor de Axios para refresco de sesión cuando la API responde 401

### Dominio jardinería
- `HomeScreen`: panel de servicios, clientes activos, personal y agenda
- `ProfileScreen`: plan del usuario, número de clientes gestionados, trabajos activos y agenda semanal
- Textos, etiquetas y secciones adaptadas a la temática de jardinería

---

## 🔗 API de prueba

Se usa DummyJSON para la parte de autenticación real:

| Endpoint | Descripción |
|----------|-------------|
| `POST https://dummyjson.com/auth/login` | Login → tokens y datos del usuario |
| `POST https://dummyjson.com/auth/refresh` | Refresh del access token |
| `GET https://dummyjson.com/auth/me` | Perfil autenticado |

Credenciales de prueba:
- `username: emilys`
- `password: emilyspass`

---

## 🚀 Cómo ejecutar

```bash
cd starter
pnpm install
pnpm start
```

---

## 📦 Resultado esperado

La aplicación permite:
1. Iniciar sesión con usuario y contraseña
2. Crear una cuenta simulada
3. Ver el contenido específico del dominio de jardinería
4. Gestionar la autenticación con tokens seguros
5. Cerrar sesión y volver al flujo de login

---

## 📝 Observación final

Este proyecto queda adaptado a la temática de una empresa de jardinería con enfoque en clientes, workers y schedules, cumpliendo con los requisitos del README de la semana 08 y manteniendo la estructura propuesta por el bootcamp.
