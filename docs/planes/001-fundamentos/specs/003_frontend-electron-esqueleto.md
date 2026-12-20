# Spec T003 — Frontend y Electron esqueleto

- Plan: 001-fundamentos
- Tarea: T003
- Subagente: implementador

## Objetivo

Crear el esqueleto del frontend (Vue 3 + Vite + TypeScript) y el de Electron.

## Requisitos frontend

- `frontend/package.json` con Vue 3, Vite, TypeScript, Pinia, Vue Router 4, Tailwind CSS 4 y Vitest + Vue Test Utils.
- `frontend/vite.config.ts` con proxy `/api` a `http://localhost:3000` y plugin de Tailwind.
- `frontend/src/main.ts` que crea la app con Pinia y Router.
- `frontend/src/rutas/index.ts` con una ruta `/` que muestra `App.vue`.
- `frontend/src/App.vue`: página inicial en catalán que llama a `GET /api/v1/salud` con un wrapper `fetch` propio y muestra el estado (`ok` o error).
- Scripts: `dev`, `build`, `test`, `lint`.

## Requisitos Electron

- `electron/package.json` con Electron y script `dev` que abre `main.js`.
- `electron/main.js`: ventana que carga `http://localhost:5173` si `NODE_ENV=development` o el `index.html` compilado en `frontend/dist` en otro caso. Sin acceso a Node desde el renderer (`contextIsolation: true`, `nodeIntegration: false`).
- La URL del servidor se lee de la variable `ORIGEN_WEB`.

## Criterios de aceptación

- `pnpm build` del frontend pasa sin errores.
- `pnpm lint` pasa.
- En local, Electron abre una ventana que muestra el estado de salud.

## Fuera de alcance

Distribución `.exe`, pantallas reales y lógica de negocio.
