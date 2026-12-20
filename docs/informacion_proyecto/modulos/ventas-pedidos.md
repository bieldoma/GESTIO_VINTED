# Módulo Ventas y Pedidos

## Responsabilidad

Detectar ventas en Vinted, crear pedidos, actualizar estados y seguimiento. Una venta es un pedido con fecha de venta; `/ventas` y `/pedidos` leen la misma tabla con filtros distintos.

## Especificación

- Sincronización en servidor (independiente de los clientes): ventas, estados de publicación, pedidos y seguimiento.
- Idempotencia: `pedido_vinted_id` único por cuenta evita duplicados en sincronizaciones repetidas.
- Al detectar venta: identifica publicación y prenda, registra precio final y fecha, crea pedido, pasa prenda a `vendida`, calcula rentabilidad, actualiza estadísticas, notifica y registra actividad.
- Estados de pedido: `pendiente`, `en_preparacion`, `enviado`, `entregado`, `incidencia`.
- Si una prenda no se encuentra, se registra incidencia sin perder datos.
- Cada pedido guarda histórico de cambios.

## API

| Método | Ruta | Descripción |
| --- | --- | --- |
| GET | `/api/v1/ventas` | Ventas (pedidos con fecha_venta). |
| GET | `/api/v1/pedidos` | Pedidos con filtros. |
| GET/PATCH | `/api/v1/pedidos/:id` | Ficha y edición. |
| POST | `/api/v1/pedidos/:id/gastos` | Añadir gasto asociado. |

## Datos

`pedidos` (id, cuenta_id, prenda_id, anuncio_id, pedido_vinted_id, precio_final, fecha_venta, estado, seguimiento, fecha_envio, fecha_entrega, creado_en, actualizado_en), `gastos_pedido` (id, pedido_id, concepto, importe, eliminado_en, creado_en, actualizado_en).

## Flujo

1. Sincronizador detecta venta.
2. Asocia prenda y cuenta; crea o actualiza pedido.
3. Actualiza estados, finanzas, notificación y actividad.

## Permisos

Solo el usuario autenticado. La sincronización la ejecuta el servidor.

## Estado actual

Base definida. Depende de la viabilidad de lectura de ventas/pedidos en Vinted.
