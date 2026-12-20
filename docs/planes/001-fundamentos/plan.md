# Plan 001 — Fundamentos del proyecto

**Estado:** en curso
**Fecha de aprobación:** 2026-12-20
**Plan anterior:** [plan 000 — documentación base](../../informacion_proyecto/memoria.md) (cerrado, no se reabre)

## Alcance

Dejar el repositorio listo para desarrollar el MVP: monorepo pnpm con backend, frontend y Electron vacíos pero arrancables, CI en verde, y el informe de viabilidad de Vinted y OpenCode que condiciona el alcance del sprint 2.

Fuera del alcance: lógica de negocio, esquema de base de datos, autenticación, pantallas reales.

## Archivos a crear o modificar

- Raíz: `package.json`, `pnpm-workspace.yaml`, `.node-version`, `.gitignore`, `.env.example`, `eslint.config.js`, `.prettierrc`, `tsconfig.base.json`, `docker-compose.yml`
- CI: `.github/workflows/ci.yml`
- Backend: `backend/package.json`, `backend/tsconfig.json`, `backend/drizzle.config.ts`, `backend/src/servidor.ts`, `backend/src/app.ts`, `backend/src/modulos/salud/saludRutas.ts`, `backend/src/compartido/logger.ts`, `backend/src/db/cliente.ts`
- Frontend: `frontend/package.json`, `frontend/tsconfig.json`, `frontend/vite.config.ts`, `frontend/index.html`, `frontend/src/main.ts`, `frontend/src/App.vue`, `frontend/src/rutas/index.ts`
- Electron: `electron/package.json`, `electron/main.js`
- Tests: `tests/backend/T002-salud.test.ts`, `tests/e2e/T003-inicio.spec.ts`, `tests/helpers/` (si hace falta)
- Docs: `docs/planes/001-fundamentos/informe-viabilidad.md`, `docs/informacion_proyecto/memoria.md` (modificar)

## Tests

- `tests/backend/T002-salud.test.ts` — backend. `GET /api/v1/salud` responde 200 con `{ estado: "ok" }`.
- `tests/e2e/T003-inicio.spec.ts` — cliente (Playwright MCP). La página inicial carga y muestra el estado de salud.

## Tareas

| Id | Descripción | Subagente | Spec | Criterio de aceptación | Estado |
| --- | --- | --- | --- | --- | --- |
| T001 | Raíz del monorepo pnpm y CI | implementador | [001](specs/001_raiz-y-ci.md) | CI en verde en la rama del plan | hecha |
| T002 | Backend esqueleto con `/api/v1/salud` | implementador | [002](specs/002_backend-esqueleto.md) | `pnpm dev` backend levanta y responde `/api/v1/salud` | hecha |
| T003 | Frontend y Electron esqueleto | implementador | [003](specs/003_frontend-electron-esqueleto.md) | `pnpm build` del frontend pasa; Electron abre la ventana en local | hecha |
| T004 | Investigación de viabilidad Vinted y OpenCode | implementador | [004](specs/004_investigacion-viabilidad.md) | Informe con confirmado y no confirmado, y recomendación para sprint 2 | hecha |
| T005 | Tests de T002 y T003 | tester | [005](specs/005_tests.md) | Tests pasan en local y en CI | reabierta (intento 2 de 3) |
| T006 | Revisión final del plan | revisor | [006](specs/006_revision.md) | Sin incumplimientos de spec ni de convenciones | pendiente |

## Modelos por rol

Según `docs/informacion_proyecto/workflow.md`:

- orquestador: `opencode-go/deepseek-v4.1-flash#max`
- implementador: `opencode-go/hy4-flash#high`
- tester: `opencode-go/deepseek-v4.1-flash#high`
- revisor: `opencode-go/hy4-flash#high`
- analista: `opencode-go/claude-haiku-5-5#high`
- localizador: `opencode-go/hy4-flash#high`

## Límite de intentos

Tres intentos por tarea (intento N de 3). Al tercer fallo la tarea queda bloqueada y el orquestador avisa al usuario.
