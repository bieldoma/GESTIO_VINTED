# Plan 000: arquitectura base

- **Estado:** aprobado
- **Fecha de aprobación:** 2026-12-20
- **Idioma de la documentación:** español

Arquitectura base acordada. No contiene tareas: las tareas llegan en los planes de cambio (`docs/planes/NNN-nombre/`).

## Módulos

| Módulo | Responsabilidad | Documento |
| --- | --- | --- |
| Autenticación | Sesión del usuario único. | [autenticacion.md](informacion_proyecto/modulos/autenticacion.md) |
| Cuentas Vinted | Cuentas, conexión, cifrado de credenciales, sincronización. | [cuentas-vinted.md](informacion_proyecto/modulos/cuentas-vinted.md) |
| Inventario | Prendas, SKU, ubicaciones, estados e histórico. | [inventario.md](informacion_proyecto/modulos/inventario.md) |
| Fotos | Almacenamiento de originales y procesadas. | [fotos.md](informacion_proyecto/modulos/fotos.md) |
| IA | Análisis, anuncios, precios, preferencias y análisis de datos. | [ia.md](informacion_proyecto/modulos/ia.md) |
| Publicaciones | Anuncios, publicación, edición y retirada en Vinted. | [publicaciones.md](informacion_proyecto/modulos/publicaciones.md) |
| Ventas y pedidos | Detección de ventas, pedidos y seguimiento. | [ventas-pedidos.md](informacion_proyecto/modulos/ventas-pedidos.md) |
| Finanzas | Ingresos, costes, beneficio y rentabilidad. | [finanzas.md](informacion_proyecto/modulos/finanzas.md) |
| Dashboard | Resumen global y por cuenta. | [dashboard.md](informacion_proyecto/modulos/dashboard.md) |
| Notificaciones | Avisos internos y push. | [notificaciones.md](informacion_proyecto/modulos/notificaciones.md) |
| Actividad | Registro de operaciones y errores. | [actividad.md](informacion_proyecto/modulos/actividad.md) |
| Tiempo real | WebSocket servidor → cliente. | [tiempo-real.md](informacion_proyecto/modulos/tiempo-real.md) |
| Frontend | SPA Vue 3 única para web y Electron. | [frontend.md](informacion_proyecto/modulos/frontend.md) |
| Electron | Cliente de escritorio Windows. | [electron.md](informacion_proyecto/modulos/electron.md) |

## Stack fijado

- **Backend:** Node.js 24 LTS, TypeScript 5 strict, Express 5, ESM, pnpm 10 workspaces.
- **Datos:** PostgreSQL 17, Drizzle ORM + drizzle-kit, Zod 4, Pino.
- **Frontend:** Vue 3, Vite, Pinia, Vue Router 4, Tailwind CSS 4, wrapper `fetch` propio, Vitest + Vue Test Utils.
- **Escritorio:** Electron (carga la URL del servidor).
- **Tiempo real:** WebSocket con `ws`, sesión por cookie.
- **Tests:** Vitest + Supertest (backend), Playwright (E2E, vía MCP en el subagente tester).
- **Desarrollo:** Docker Compose con `postgres:17`, fnm y `.node-version`.
- **CI:** GitHub Actions (`.github/workflows/ci.yml`), lo crea la primera tarea del primer plan de cambio.

Detalle en [stack.md](informacion_proyecto/stack.md).

## Estructura

Un único repositorio con `backend/`, `frontend/`, `electron/`, `tests/`, `docs/`, `datos/`, `scripts/`. Backend por módulos y capas `ruta → controlador → servicio → repositorio`. Frontend por funcionalidades. Detalle en [arquitectura.md](informacion_proyecto/arquitectura.md).

## Contrato de API

- REST JSON con prefijo `/api/v1` y WebSocket en `/api/v1/ws`.
- Fechas ISO 8601 en UTC.
- Éxito: objeto o lista directa. Error: `{ "error": { "codigo", "mensaje", "detalles" } }` con `codigo` en `UPPER_SNAKE_CASE` y `mensaje` en catalán.
- Listas paginadas por offset: `{ elementos, total, pagina, porPagina }`, máximo 100.
- Sesión por cookie `httpOnly`, `SameSite=Lax`, token opaco guardado hasheado en `sesiones`.
- Cuerpo JSON máximo 1 MB; fotos máximo 15 MB y 10 por prenda.
- Límite de peticiones: 300/min por sesión; login 10 intentos cada 15 min.
- Sin CORS en producción (mismo origen); proxy de Vite en desarrollo.

Detalle por módulo en `informacion_proyecto/modulos/`.

## Datos

- Tablas: `usuarios`, `sesiones`, `cuentas_vinted`, `ubicaciones`, `prendas`, `fotos`, `anuncios`, `pedidos`, `gastos_pedido`, `preferencias_ia`, `notificaciones`, `actividad`, `recomendaciones_precio`.
- Identificadores `uuid`; importes `numeric(10,2)`; fechas `timestamptz`; timestamps `creado_en` y `actualizado_en` (salvo `actividad`, solo `creado_en`).
- Venta y pedido comparten la tabla `pedidos`.
- Borrado lógico con `eliminado_en` en tablas auxiliares; prendas, anuncios y pedidos nunca se borran.
- Fotos en `datos/fotos/<prendaId>/originales/` y `procesadas/`; en base de datos solo la ruta relativa.
- Seeds: solo el usuario.

Detalle en [arquitectura.md](informacion_proyecto/arquitectura.md).

## Decisiones que no cambian sin plan

- Un solo usuario, sin roles.
- La IA propone; el usuario aprueba publicar y cambiar precios.
- El servidor trabaja sin clientes conectados; los clientes no tienen base de datos propia.
- Las sincronizaciones son idempotentes: nunca duplican ventas, pedidos ni eventos.
- Los errores de integración no borran datos: la prenda queda en borrador con el error visible.
- Los secretos viven solo en el servidor (`.env` o base de datos cifrada).

## Dependencia crítica

La publicación automática y la lectura de ventas/pedidos propios en Vinted no tienen API pública confirmada. Piloterr aporta datos públicos de solo lectura (anuncios, perfiles, búsqueda) para comparar precios, no para publicar ni leer ventas propias. La integración real se valida en el primer plan de cambio; si no es viable, se propone alternativa antes de cerrar el alcance del MVP.
