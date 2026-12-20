# 003 — Tests de integración INT-001

- Plan: 001-fundamentos
- Tarea: INT-001
- Agente: tester (deepseek-v4.1-flash high)
- Fecha: 2026-12-20
- Intento: integración

## Qué se hizo

Se escribieron dos tests de integración de extremo a extremo del plan 001, en catalán y con prefijo `INT-001-` en el nombre de archivo y en cada caso:

- `tests/backend/INT-001-salut-servidor.test.ts` (Vitest): arranca `app` en un puerto efímero real y comprueba con `fetch` que `GET /api/v1/salud` responde 200, con `content-type` JSON y cuerpo `{ estado: "ok" }`.
- `tests/e2e/INT-001-flux-salut.spec.ts` (Playwright): comprueba el flujo completo a través del proxy de Vite. Un caso abre la página inicial, espera la respuesta 200 de `GET /api/v1/salud`, verifica su cuerpo, comprueba el encabezado `Gestió Vinted` y el texto `Estat del servidor: ok`, y exige que no haya errores de consola ni `pageerror`. El otro caso pide `/api/v1/salud` con el `request` de Playwright contra la URL base del frontend y verifica 200 y `{ estado: "ok" }`.

Todos los archivos nuevos cumplen CodigoBiel: solo `function`, sin funciones flecha y sin operadores ternarios.

## Por qué

El test de backend usa un listener real en lugar de Supertest directo sobre `app` para cubrir el transporte HTTP de extremo a extremo, complementando el test unitario de T002. El test de cliente usa el `webServer` existente de Playwright, que en CI arranca backend en 3000 y Vite en 5173, así que no hizo falta tocar `tests/vitest.config.ts`, `tests/playwright.config.ts` ni `.github/workflows/ci.yml`: el patrón `backend/**/*.test.ts` de Vitest y `testDir: './e2e'` de Playwright ya recogen ambos archivos. En local se usó backend en `PORT=3100` y una configuración temporal de Vite con proxy a 3100, retirada antes del commit, porque el puerto 3000 está ocupado por un proceso ajeno.

## Archivos

- creado: `tests/backend/INT-001-salut-servidor.test.ts`
- creado: `tests/e2e/INT-001-flux-salut.spec.ts`
- creado: `docs/planes/001-fundamentos/logs/logs_tester/003_integracion-int001.md`
- leído: `docs/informacion_proyecto/workflow.md`, `docs/informacion_proyecto/convenciones.md`, `docs/planes/001-fundamentos/plan.md`, `tests/vitest.config.ts`, `tests/playwright.config.ts`, `.github/workflows/ci.yml`

## Resultado

Criterio de aceptación: tests escritos y pasan en local; pendiente de confirmar en CI tras el push.

Comandos y resultado local (shims de Corepack antepuestos al PATH):

- `pnpm lint`: código 0.
- `pnpm test`: código 0; 2 archivos y 2 tests pasados (`tests/backend/T002-salud.test.ts` y `tests/backend/INT-001-salut-servidor.test.ts`).
- `E2E_SERVIDORES_EXTERNOS=1 pnpm --filter @gestio-vinted/tests test:e2e`: código 0; 3 tests pasados (`tests/e2e/T003-inicio.spec.ts` y los dos de `tests/e2e/INT-001-flux-salut.spec.ts`).

Comprobación del cliente:

- URL: `http://localhost:5173/` (Vite dev con proxy temporal `/api` a `http://localhost:3100`, backend en `PORT=3100`).
- Pasos: abrir `/`, capturar la respuesta de `GET /api/v1/salud`, esperar encabezado y texto `Estat del servidor: ok`, revisar consola y página, y pedir `/api/v1/salud` a través del proxy.
- Comprobado: respuesta 200 con `{ estado: "ok" }` en el flujo de la página y en la petición directa al proxy; la UI muestra `Gestió Vinted` y `Estat del servidor: ok`; sin errores de consola ni de página.

## Problemas y pendientes

El orquestador debe confirmar el CI tras el push; el CI ya ejecuta `pnpm test` y `test:e2e` con Chromium y `webServer`, por lo que ambos tests de integración se ejecutarán allí sin cambios de configuración.
