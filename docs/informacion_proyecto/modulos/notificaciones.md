# Módulo Notificaciones

## Responsabilidad

Centro de notificaciones dentro de la aplicación, separado del registro de actividad.

## Especificación

- Tipos: nueva venta, nuevo pedido, cambio de estado, enviado, entregado, error de publicación, error de sincronización, problema de conexión, baja rotación, recomendación de IA.
- Consultar anteriores, marcar leídas, pendientes, ir al elemento relacionado, ver cuenta y prioridad.
- Push a móvil y escritorio queda para después del MVP.
- Cada notificación nueva se emite por WebSocket.

## API

| Método | Ruta | Descripción |
| --- | --- | --- |
| GET | `/api/v1/notificaciones` | Listar. |
| PATCH | `/api/v1/notificaciones/:id` | Marcar leída. |
| POST | `/api/v1/notificaciones/leer-todas` | Marcar todas. |

## Datos

`notificaciones` (id, cuenta_id, tipo, titulo, mensaje, entidad_tipo, entidad_id, leida_en, importante, eliminado_en, creado_en, actualizado_en).

## Flujo

1. Un evento (venta, error, recomendación) crea la notificación.
2. Se muestra en el centro y se emite `notificacion:nueva`.

## Permisos

Solo el usuario autenticado.

## Estado actual

Base definida. Implementación pendiente (plan 001); push fuera del MVP.
