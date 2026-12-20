# AGENTS.md

Índice del proyecto. Léelo antes de actuar.

## Lectura obligatoria

1. Este archivo.
2. `docs/informacion_proyecto/workflow.md` (fases, roles, fallos, logs).
3. `.opencode/skills/github-workflow/SKILL.md` (ramas, commits, PR, CI).
4. `docs/informacion_proyecto/memoria.md` (estado actual).
5. La documentación del módulo o de la tarea que vayas a tocar.

No leas documentos que no necesites. Si algo ya está en otro documento, enlázalo.

## Documentación

| Documento | Contenido |
| --- | --- |
| `docs/plan.md` | Arquitectura base y stack fijado. |
| `docs/informacion_proyecto/proyecto.md` | Objetivo, usuarios, funcionalidades, plataforma y decisiones. |
| `docs/informacion_proyecto/arquitectura.md` | Árbol de directorios, capas y módulos. |
| `docs/informacion_proyecto/stack.md` | Versiones y comandos. |
| `docs/informacion_proyecto/convenciones.md` | Nomenclatura e idiomas. |
| `docs/informacion_proyecto/agentes.md` | Roles, modelos y permisos. |
| `docs/informacion_proyecto/modulos/` | Un documento por módulo. |
| `docs/informacion_proyecto/memoria.md` | Estado y historial de planes. |
| `docs/planes/NNN-nombre/` | Planes de cambio: `plan.md`, `specs/`, `fallos/`, `logs/`. |

## GitHub

- Ramas: `main` (producción), `dev` (integración), `plan/000-base` y `plan/NNN-nombre`.
- Commits convencionales con tipo en inglés y descripción en español: `feat(prendas): ...`.
- PR siempre contra `dev`.
- Detalle en la skill `github-workflow`.

## Agentes

| Rol | Resumen |
| --- | --- |
| bootstrap | Entrevista, documentación base y planes. |
| orquestador | Reparte tareas, vigila CI y cierra planes. |
| implementador | Escribe el código de una tarea. |
| tester | Escribe y ejecuta tests (Playwright MCP para interfaz). |
| revisor | Revisa código contra su spec. |
| analista / localizador | Diagnostican fallos de tests. |

Detalle en `docs/informacion_proyecto/agentes.md`.

## Reglas

- Una sola fuente de verdad por tema: no dupliques contenido.
- No inventes funcionalidades ni asumas APIs externas.
- Publicación y cambio de precio siempre con aprobación humana.
- La IA no inventa datos de prendas y nunca modifica precios.
- Las fotos originales se conservan; las procesadas van aparte.
- Los secretos no se exponen en frontend ni en logs.
- Los planes `completado` no se modifican.
- No hagas commit en `dev` ni en `main`; nunca force push, reset, rebase ni merge local.
- Documentos cortos (unas 150 líneas máximo).
