# 003 — Frontend y Electron esqueleto

- Plan: 001-fundamentos
- Tarea: T003
- Agente: implementador (hy4-flash high)
- Fecha: 2026-12-20
- Intento: 1 de 3

## Qué se hizo

Se creó el workspace `frontend` con Vue 3, Vite, TypeScript estricto, Pinia, Vue Router 4, Tailwind CSS 4, Vitest y Vue Test Utils. `vite.config.ts` registra los plugins de Vue y Tailwind y el proxy `/api` a `http://localhost:3000`. `main.ts` monta la app con Pinia y Router; `rutas/index.ts` define la ruta `/` con `App.vue`; `App.vue` muestra la página inicial en catalán y, al montarse, llama a `GET /api/v1/salud` mediante el wrapper propio `clienteHttp.ts`, mostrando `ok` o el error. Se creó el workspace `electron` con `main.js`, que abre una ventana con `contextIsolation: true` y `nodeIntegration: false`, carga `ORIGEN_WEB` (por defecto `http://localhost:5173`) en desarrollo y `frontend/dist/index.html` en otro caso. Se actualizó `pnpm-lock.yaml`.

## Por qué

Vue Router se fijó en la rama 4 (4.6.5) porque la spec y el stack exigen la 4, aunque la última versión disponible sea la 5. El `build` del frontend es solo `vite build`: el criterio es que compile, y añadir `vue-tsc` habría introducido una dependencia y una comprobación que la spec no pide; el tipado estricto se hereda de `tsconfig.base.json`. `NODE_ENV` se considera `development` cuando no está definido, igual que hace `logger.ts` en el backend, para que el script `dev` abra la ventana en local en Windows sin añadir `cross-env`. La ruta `/` apunta directamente a `App.vue`, que es también el componente raíz, sin `<RouterView>` ni una vista adicional: es la lectura literal de la spec y evita crear un archivo que no pide. No se añadió `jsdom`: la spec solo nombra Vitest y Vue Test Utils, y la configuración de entorno DOM queda para quien escriba los tests en T005.

## Archivos

- creado: frontend/package.json
- creado: frontend/tsconfig.json
- creado: frontend/index.html
- creado: frontend/vite.config.ts
- creado: frontend/src/main.ts
- creado: frontend/src/style.css
- creado: frontend/src/App.vue
- creado: frontend/src/rutas/index.ts
- creado: frontend/src/compartido/clienteHttp.ts
- creado: electron/package.json
- creado: electron/main.js
- modificado: pnpm-lock.yaml
- creado: docs/planes/001-fundamentos/logs/logs_implementador/003_frontend-electron-esqueleto.md

## Resultado

Criterio de aceptación cumplido. `pnpm build` termina con código 0 (frontend y backend), `pnpm lint` termina con código 0 y `pnpm test` sigue en verde sin archivos de test. La comprobación de Electron se hizo en local con el backend en `PORT=3100` y una configuración temporal de Vite (no incluida en el commit) que apuntaba el proxy a 3100, porque el puerto 3000 está ocupado por un `node src/server/index.js` ajeno al proyecto. Electron se lanzó con `ORIGEN_WEB=http://localhost:5173` y `--remote-debugging-port=9222`; por CDP se leyó el texto de la ventana: `Gestió Vinted` y `Estat del servidor: ok`. Los procesos y el archivo temporal se retiraron después.

## Problemas y pendientes

Los tests de esta tarea los escribe el tester en T005; con mount de componentes puede necesitar `jsdom` y `test.environment` en la configuración de Vite. No se comprobó el modo producción (`loadFile` de `frontend/dist/index.html`), fuera del alcance del esqueleto; en ese modo no hay proxy `/api`, por lo que hará falta un servidor accesible. El `pnpm.exe` del PATH (nvm) sigue roto en esta máquina: las verificaciones se hicieron anteponiendo al PATH los shims de Corepack de `C:\Users\bield\AppData\Roaming\npm`.
