# Módulo Frontend

## Responsabilidad

Una sola interfaz web responsive (Vue 3 + Vite SPA) usada desde navegador y desde Electron. No guarda datos propios; todo pasa por el servidor.

## Especificación

- Vue 3, Vite, Pinia, Vue Router 4, Tailwind CSS 4 con componentes propios.
- Organización por funcionalidad (`frontend/src/funcionalidades/`) más `componentes/`, `composables/`, `stores/`, `rutas/`.
- Cliente HTTP: wrapper propio sobre `fetch` con cookies y manejo de errores.
- Composable `useTiempoReal.ts` para WebSocket.
- Pantallas: login, dashboard global y por cuenta, inventario y ficha de prenda, fotos, análisis IA, anuncio, publicaciones, ventas, pedidos, finanzas, notificaciones, actividad, preferencias IA, ajustes de cuentas.
- Tests de componentes con Vitest + Vue Test Utils; E2E con Playwright.

## API

Consume `/api/v1` del backend; en desarrollo con proxy de Vite.

## Datos

Sin persistencia local; estado en stores Pinia.

## Flujo

1. Login guarda sesión en cookie.
2. Las pantallas cargan datos por REST y se actualizan con eventos WebSocket.

## Permisos

Requiere sesión.

## Estado actual

Esqueleto creado en el plan 001: Vue 3 + Vite + TypeScript, Pinia, Router 4, Tailwind 4, proxy `/api` y ruta inicial que muestra el estado de salud. Pantallas y funcionalidades pendientes (sprint 2).
