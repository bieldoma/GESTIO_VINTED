# Spec T005 — Tests de T002 y T003

- Plan: 001-fundamentos
- Tarea: T005
- Subagente: tester

## Objetivo

Escribir y ejecutar los tests de las tareas T002 y T003 con los prefijos obligatorios.

## Requisitos

- `tests/backend/T002-salud.test.ts` (Vitest + Supertest): `GET /api/v1/salud` responde 200 con `{ estado: "ok" }`. Los nombres de los casos empiezan por `T002-` y van en catalán.
- `tests/e2e/T003-inicio.spec.ts` (Playwright, usando Playwright MCP): la página inicial carga, muestra el estado de salud y no hay errores de consola. Nombres en catalán con prefijo `T003-`.
- Helpers compartidos, si hacen falta, en `tests/helpers/` sin prefijo.
- Ejecutar los tests en local y confirmar que pasan en CI.

## Criterios de aceptación

- Ambos archivos existen y pasan.
- En el log del tester consta la URL, los pasos y lo comprobado.

## Fuera de alcance

Tests de integración `INT-NNN` (se escriben al cerrar el plan).
