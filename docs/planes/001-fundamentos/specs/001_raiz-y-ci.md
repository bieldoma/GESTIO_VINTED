# Spec T001 — Raíz del monorepo pnpm y CI

- Plan: 001-fundamentos
- Tarea: T001
- Subagente: implementador

## Objetivo

Crear la raíz del monorepo con pnpm workspaces, herramientas de calidad y el workflow de GitHub Actions.

## Requisitos

- `package.json` raíz privado con scripts: `dev`, `build`, `test`, `lint`, `format`. Los scripts delegan en los paquetes con `pnpm -r --if-present`.
- `pnpm-workspace.yaml` con `backend`, `frontend`, `electron` y `tests`.
- `.node-version` con `24`.
- `.gitignore`: `node_modules`, `dist`, `.env`, `datos/`, `coverage`, `*.log`.
- `.env.example` con las variables de `docs/informacion_proyecto/stack.md`, sin valores.
- ESLint 9 (flat config) + Prettier con la configuración de TypeScript.
- `tsconfig.base.json` con `strict: true`, `module: NodeNext`, `target: ES2023`.
- `docker-compose.yml` con servicio `postgres` usando `postgres:17`, volumen para datos y volumen `datos/fotos` para las fotos. Variables desde `.env`.
- `.github/workflows/ci.yml`: se dispara en push a `plan/**` y en PR a `dev`; instala pnpm 10 y Node 24 con fnm o `actions/setup-node`, ejecuta `pnpm install --frozen-lockfile`, `pnpm lint` y `pnpm test`. Incluye servicio `postgres:17` con base `gestio_vinted_test` y variable `DATABASE_URL_TEST`.

## Criterios de aceptación

- El workflow existe y pasa en verde en un push a la rama del plan.
- `pnpm install` y `pnpm lint` funcionan en local.

## Fuera de alcance

Código de aplicación.
