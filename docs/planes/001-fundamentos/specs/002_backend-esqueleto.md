# Spec T002 — Backend esqueleto

- Plan: 001-fundamentos
- Tarea: T002
- Subagente: implementador

## Objetivo

Crear el esqueleto del backend según `docs/informacion_proyecto/stack.md` y `arquitectura.md`.

## Requisitos

- `backend/package.json` con Express 5, Drizzle ORM, drizzle-kit, Zod 4, Pino, dotenv, TypeScript, tsx, Vitest y Supertest. ESM (`"type": "module"`).
- `backend/src/servidor.ts` que arranca en el puerto `PORT` (por defecto 3000) y registra el inicio con Pino.
- `backend/src/app.ts` que monta JSON con límite de 1 MB, `pino-http` y las rutas bajo `/api/v1`.
- `backend/src/modulos/salud/saludRutas.ts`: `GET /api/v1/salud` devuelve `{ estado: "ok" }` sin autenticación.
- `backend/src/compartido/logger.ts` con Pino en niveles `debug` en desarrollo e `info` en producción.
- `backend/src/db/cliente.ts` que crea el cliente Drizzle con `DATABASE_URL` (no se usa todavía).
- `backend/drizzle.config.ts` apuntando a `backend/migraciones/`.
- Manejador de errores que devuelva `{ error: { codigo, mensaje, detalles } }` con código `ERROR_INTERNO` para errores no controlados.
- Scripts: `dev` (tsx watch), `build` (tsc), `test` (vitest run), `lint` (eslint).

## Criterios de aceptación

- `pnpm dev` en `backend` levanta el servidor y `GET /api/v1/salud` responde 200 con `{ estado: "ok" }`.
- `pnpm lint` y `pnpm build` pasan.

## Fuera de alcance

Autenticación, esquema de datos y lógica de negocio.
