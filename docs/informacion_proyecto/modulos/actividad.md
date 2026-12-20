# Módulo Actividad

## Responsabilidad

Registro de todo lo que ocurre en la plataforma en PostgreSQL, para trazabilidad y diagnóstico.

## Especificación

- Registra operaciones de prendas, anuncios, IA, fotos, publicación, ventas, pedidos, sincronización, finanzas, configuración y errores.
- Campos: cuenta, tipo, acción, descripción, fecha, resultado, estado, módulo, error técnico, entidad afectada.
- Operaciones de IA guardan qué se pidió, qué se procesó, qué resultado y si falló.
- Nunca guarda contraseñas, tokens ni secretos.
- Filtros por fecha, cuenta, módulo, tipo, resultado y entidad.

## API

| Método | Ruta | Descripción |
| --- | --- | --- |
| GET | `/api/v1/actividad` | Listar con filtros y paginación. |

## Datos

`actividad` (id, cuenta_id, modulo, tipo, accion, descripcion, resultado, estado, error_tecnico, entidad_tipo, entidad_id, creado_en).

## Flujo

1. Un módulo ejecuta una operación.
2. Se inserta el registro.
3. El usuario lo consulta filtrado.

## Permisos

Solo el usuario autenticado.

## Estado actual

Base definida. Implementación pendiente (plan 001).
