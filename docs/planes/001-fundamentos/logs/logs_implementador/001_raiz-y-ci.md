# 001 — Raíz del monorepo pnpm y CI

- Plan: 001-fundamentos
- Tarea: T001
- Agente: implementador (hy4-flash high)
- Fecha: 2026-12-20
- Intento: 1 de 3

## Qué se hizo

Se creó la raíz del monorepo: `package.json` privado con los cinco scripts delegados en los paquetes con `pnpm -r --if-present`, `pnpm-workspace.yaml` con `backend`, `frontend`, `electron` y `tests`, `.node-version` con `24`, `.gitignore` y `.env.example`. Se añadieron ESLint 9 con configuración plana y reglas recomendadas de TypeScript, Prettier, `tsconfig.base.json` estricto en `NodeNext`/`ES2023`, y `docker-compose.yml` con PostgreSQL 17 y los dos volúmenes. Se generó `pnpm-lock.yaml` con pnpm 10.34.10. Se creó `.github/workflows/ci.yml`: push a `plan/**` y PR a `dev`, Node 24 y pnpm 10.34.10, instalación congelada, `pnpm lint` y `pnpm test`, con servicio `postgres:17` y `DATABASE_URL_TEST` apuntando a `gestio_vinted_test`.

## Por qué

Se fijó la versión exacta de pnpm en `packageManager`, en el lockfile y en la action para que local y CI usen la misma. Se añadieron `POSTGRES_USER`, `POSTGRES_PASSWORD` y `POSTGRES_DB` a `.env.example` porque `docker-compose.yml` toma las credenciales del entorno, como pide la spec; el resto de variables son las de `stack.md`, sin valores. No se crearon los directorios de los workspaces ni código de aplicación: son trabajo de T002 y T003.

## Archivos

- creado: package.json
- creado: pnpm-workspace.yaml
- creado: .node-version
- creado: .gitignore
- creado: .env.example
- creado: eslint.config.js
- creado: .prettierrc
- creado: tsconfig.base.json
- creado: docker-compose.yml
- creado: .github/workflows/ci.yml
- creado: pnpm-lock.yaml
- creado: docs/planes/001-fundamentos/logs/logs_implementador/001_raiz-y-ci.md

## Resultado

Criterio de aceptación cumplido en local: `pnpm install --frozen-lockfile`, `pnpm lint`, `pnpm test` y `pnpm exec eslint eslint.config.js` terminan con código 0. El workflow existe; su resultado en remoto se comprueba con el push de este commit.

## Problemas y pendientes

En esta máquina el `pnpm.exe` del PATH (directorio nvm) está roto y devuelve `CommandNotFound`; no se pudo renombrar por falta de permisos. La verificación se hizo con los shims de Corepack instalados en el directorio npm del usuario y antepuestos al PATH de la sesión. Los workspaces `backend`, `frontend`, `electron` y `tests` se crearán en T002 y T003, cuando tengan scripts propios de `dev`, `build`, `test`, `lint` y `format`.
