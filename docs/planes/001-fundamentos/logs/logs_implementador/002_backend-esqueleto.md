# 002 — Backend esqueleto con /api/v1/salud

- Plan: 001-fundamentos
- Tarea: T002
- Agente: implementador (hy4-flash high)
- Fecha: 2026-12-20
- Intento: 1 de 3

## Qué se hizo

Se creó el workspace `backend` con `package.json` ESM y sus dependencias (Express 5, Drizzle ORM, drizzle-kit, Zod 4, Pino + pino-http, dotenv, `pg`, TypeScript, tsx, Vitest y Supertest), `tsconfig.json` que extiende la base estricta en `NodeNext`, y `drizzle.config.ts` apuntando a `migraciones/`. Se implementaron `logger.ts` (debug en desarrollo, info en producción), `manejadorErrores.ts` (respuesta `{ error: { codigo, mensaje, detalles } }` con `ERROR_INTERNO`), `saludRutas.ts` (`GET /api/v1/salud` → `{ estado: "ok" }`), `app.ts` (JSON con límite 1 MB, pino-http, rutas bajo `/api/v1` y manejador de errores), `servidor.ts` (puerto `PORT`, 3000 por defecto, con log de arranque) y `cliente.ts` (cliente Drizzle con `DATABASE_URL`, aún sin uso). Se actualizó `pnpm-lock.yaml`.

## Por qué

Se usaron importadores con extensión `.js` para cumplir `NodeNext` en el build y que `tsx` los resuelva en desarrollo. `pino-http` se importa con la exportación nombrada `pinoHttp`: su `d.ts` declara un `export default`, pero al ser paquete CommonJS TypeScript resolvía el import por defecto como el namespace del módulo, que no es invocable. Se añadió `@types/pg` porque el driver `pg` no trae tipos propios y el build estricto los exige. El script `test` lleva `--passWithNoTests` para que `pnpm test` siga en verde en CI hasta que T005 añada los tests de la tarea. El puerto se lee de `PORT` con valor por defecto 3000; no se valida un valor no numérico porque está fuera del alcance del esqueleto.

## Archivos

- creado: backend/package.json
- creado: backend/tsconfig.json
- creado: backend/drizzle.config.ts
- creado: backend/migraciones/.gitkeep
- creado: backend/src/compartido/logger.ts
- creado: backend/src/compartido/manejadorErrores.ts
- creado: backend/src/modulos/salud/saludRutas.ts
- creado: backend/src/app.ts
- creado: backend/src/servidor.ts
- creado: backend/src/db/cliente.ts
- modificado: pnpm-lock.yaml
- creado: docs/planes/001-fundamentos/logs/logs_implementador/002_backend-esqueleto.md

## Resultado

Criterio de aceptación cumplido: `pnpm lint`, `pnpm build` y `pnpm test` terminan con código 0, y `pnpm dev` en `backend` arranca con `GET /api/v1/salud` → 200 `{ estado: "ok" }`. El puerto 3000 estaba ocupado por un proceso `node` ajeno al proyecto iniciado antes de esta tarea, así que la comprobación HTTP se hizo con `PORT=3100`; la verificación directa de la app con Supertest también devolvió 200 y `{ estado: "ok" }`. El manejador de errores se comprobó con una ruta que lanza una excepción: 500 con `{ error: { codigo: "ERROR_INTERNO", mensaje: "Error intern del servidor", detalles: [] } }`.

## Problemas y pendientes

Los tests de esta tarea los escribe el tester en T005; no se crearon aquí. El esquema Drizzle y el uso real de `db` quedan para tareas posteriores, fuera del alcance de este plan. En esta máquina el `pnpm.exe` del PATH (nvm) sigue roto; las verificaciones se hicieron anteponiendo al PATH los shims de Corepack de `C:\Users\bield\AppData\Roaming\npm`.
