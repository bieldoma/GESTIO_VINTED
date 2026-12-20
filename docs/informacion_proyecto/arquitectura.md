# Arquitectura

## Árbol de directorios

```text
/
├── AGENTS.md
├── docker-compose.yml
├── package.json              # scripts raíz y workspaces pnpm
├── pnpm-workspace.yaml
├── .node-version
├── .env.example
├── backend/
│   ├── migraciones/          # generadas por drizzle-kit
│   ├── seeds/
│   └── src/
│       ├── servidor.ts       # arranque HTTP + WebSocket
│       ├── compartido/       # errores, middleware, utilidades, config
│       ├── trabajos/         # tareas programadas y en segundo plano
│       └── modulos/
│           ├── autenticacion/
│           ├── cuentas-vinted/
│           ├── inventario/
│           ├── fotos/
│           ├── ia/
│           ├── publicaciones/
│           ├── ventas-pedidos/
│           ├── finanzas/
│           ├── dashboard/
│           ├── notificaciones/
│           └── actividad/
├── frontend/
│   └── src/
│       ├── funcionalidades/  # una carpeta por módulo
│       ├── componentes/
│       ├── composables/
│       ├── stores/
│       └── rutas/
├── electron/
├── tests/
│   ├── backend/              # TXXX-*.test.ts e INT-NNN-*.test.ts
│   ├── e2e/                  # Playwright
│   └── helpers/
├── datos/                    # fotos subidas (fuera de git, volumen Docker)
├── scripts/
└── docs/
    ├── plan.md
    ├── informacion_proyecto/
    │   ├── workflow.md
    │   ├── proyecto.md
    │   ├── arquitectura.md
    │   ├── stack.md
    │   ├── convenciones.md
    │   ├── agentes.md
    │   ├── memoria.md
    │   └── modulos/
    └── planes/
```

## Capas del backend

Cada módulo de `backend/src/modulos/` tiene los mismos archivos por capa:

- `xxxRutas.ts`: define las rutas y las valida con Zod.
- `xxxControlador.ts`: traduce petición y respuesta HTTP.
- `xxxServicio.ts`: reglas de negocio; aquí viven las transacciones y la idempotencia.
- `xxxRepositorio.ts`: acceso a datos con Drizzle.
- `xxxModelo.ts`: esquemas de tabla Drizzle y tipos.

La lógica no se salta capas. Un servicio no conoce Express; un repositorio no contiene reglas de negocio. Las consultas agregadas del dashboard pueden usar SQL directo.

## Frontend

SPA Vue 3 organizada por funcionalidad. Cada funcionalidad tiene sus páginas, componentes y composables; los stores de Pinia son compartidos. Las llamadas al servidor pasan siempre por el wrapper `fetch` propio, que envía la cookie de sesión y normaliza errores. El tiempo real usa el composable `useTiempoReal.ts`.

Electron carga la URL del servidor en una ventana; no tiene acceso a secretos ni base de datos.

## Módulos

Los documentos de cada módulo están en `modulos/`:

- [autenticacion.md](modulos/autenticacion.md)
- [cuentas-vinted.md](modulos/cuentas-vinted.md)
- [inventario.md](modulos/inventario.md)
- [fotos.md](modulos/fotos.md)
- [ia.md](modulos/ia.md)
- [publicaciones.md](modulos/publicaciones.md)
- [ventas-pedidos.md](modulos/ventas-pedidos.md)
- [finanzas.md](modulos/finanzas.md)
- [dashboard.md](modulos/dashboard.md)
- [notificaciones.md](modulos/notificaciones.md)
- [actividad.md](modulos/actividad.md)
- [tiempo-real.md](modulos/tiempo-real.md)
- [frontend.md](modulos/frontend.md)
- [electron.md](modulos/electron.md)

## Modelo de datos

Base de datos PostgreSQL 17, esquema gestionado con Drizzle y migraciones de drizzle-kit.

| Tabla | Campos principales | Notas |
| --- | --- | --- |
| `usuarios` | `id`, `email`, `hash_contrasena`, `creado_en`, `actualizado_en` | Un solo registro. |
| `sesiones` | `id`, `usuario_id`, `hash_token`, `expira_en`, `revocada_en`, `creado_en` | Token opaco hasheado. |
| `cuentas_vinted` | `id`, `nombre`, `credenciales_cifradas`, `estado_conexion`, `ultima_sincronizacion_en`, `creado_en`, `actualizado_en` | Credenciales cifradas. |
| `ubicaciones` | `id`, `nombre`, `eliminado_en`, `creado_en`, `actualizado_en` | Borrado lógico. |
| `prendas` | `id`, `sku`, `cuenta_vinted_id`, `ubicacion_id`, `titulo`, `marca`, `categoria`, `subcategoria`, `talla`, `color`, `modelo`, `estado_conservacion`, `descripcion`, `coste_adquisicion`, `precio_previsto`, `precio_publicado`, `precio_final`, `estado`, `fecha_incorporacion`, `fecha_venta`, `creado_en`, `actualizado_en` | Nunca se borra. |
| `fotos` | `id`, `prenda_id`, `tipo` (`original`/`procesada`), `ruta_relativa`, `orden`, `seleccionada`, `herramienta`, `foto_origen_id`, `eliminado_en`, `creado_en`, `actualizado_en` | Originales inmutables. |
| `anuncios` | `id`, `prenda_id`, `titulo`, `descripcion`, `atributos`, `precio`, `estado`, `publicacion_vinted_id`, `ultimo_error`, `creado_en`, `actualizado_en` | Nunca se borra. |
| `pedidos` | `id`, `cuenta_vinted_id`, `prenda_id`, `anuncio_id`, `pedido_vinted_id`, `fecha_venta`, `precio_final`, `estado`, `seguimiento`, `fecha_envio`, `fecha_entrega`, `creado_en`, `actualizado_en` | Venta y pedido en una tabla; único por `(cuenta_vinted_id, pedido_vinted_id)`. |
| `gastos_pedido` | `id`, `pedido_id`, `concepto`, `importe`, `eliminado_en`, `creado_en`, `actualizado_en` | Comisiones y gastos. |
| `preferencias_ia` | `id`, `ambito`, `marca`, `categoria`, `contenido`, `creado_en`, `actualizado_en` | Generales o específicas. |
| `notificaciones` | `id`, `cuenta_vinted_id`, `tipo`, `titulo`, `mensaje`, `entidad_tipo`, `entidad_id`, `leida_en`, `importante`, `eliminado_en`, `creado_en` | |
| `actividad` | `id`, `cuenta_vinted_id`, `modulo`, `tipo`, `accion`, `descripcion`, `resultado`, `entidad_tipo`, `entidad_id`, `detalle_tecnico`, `creado_en` | Solo inserción. |
| `recomendaciones_precio` | `id`, `prenda_id`, `precio_actual`, `precio_recomendado`, `motivo`, `estado`, `eliminado_en`, `creado_en`, `actualizado_en` | |

Convenciones de datos: identificadores `uuid`, importes `numeric(10,2)`, fechas `timestamptz`, borrado lógico solo donde existe `eliminado_en`.

## Almacenamiento de fotos

```text
datos/fotos/<prendaId>/originales/<fotoId>.<ext>
datos/fotos/<prendaId>/procesadas/<fotoId>.<ext>
```

En base de datos se guarda la ruta relativa a `FOTOS_DIR`. En Docker, `datos/fotos` es un volumen.

## Trabajos en segundo plano

Los trabajos del servidor (sincronización periódica, reintentos, análisis pendientes) viven en `backend/src/trabajos/` y arrancan con el servidor. No dependen de que haya clientes conectados.
