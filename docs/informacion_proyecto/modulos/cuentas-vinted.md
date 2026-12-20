# Módulo Cuentas Vinted

## Responsabilidad

Registrar y configurar las cuentas Vinted que el usuario administra. Cada prenda, anuncio y pedido pertenece a una cuenta concreta.

## Especificación

- Alta, edición, desconexión y estado de sincronización por cuenta.
- Credenciales de conexión cifradas en base de datos (nunca en logs ni frontend).
- El modelo admite varias cuentas desde el MVP, aunque inicialmente solo haya una.
- La sincronización se delega al módulo de ventas/pedidos y a los trabajos del servidor.

## API

| Método | Ruta | Descripción |
| --- | --- | --- |
| GET/POST | `/api/v1/cuentas-vinted` | Listar y crear cuentas. |
| PATCH/DELETE | `/api/v1/cuentas-vinted/:id` | Editar o desconectar. |
| POST | `/api/v1/cuentas-vinted/:id/conectar` | Guardar credenciales cifradas y probar conexión. |
| POST | `/api/v1/cuentas-vinted/:id/sincronizar` | Lanzar sincronización manual. |

## Datos

`cuentas_vinted` (id, nombre, identificador_vinted, credenciales_cifradas, estado_sincronizacion, ultima_sincronizacion_en, creado_en, actualizado_en).

## Flujo

1. Usuario añade cuenta y guarda credenciales.
2. Se cifran y se comprueba conexión.
3. Se muestra estado de sincronización.

## Permisos

Solo el usuario autenticado. Los datos de cada cuenta quedan filtrados por `cuenta_id`.

## Estado actual

Base definida. Viabilidad investigada en el plan 001 (`docs/planes/001-fundamentos/informe-viabilidad.md`): la API oficial está restringida a empresas Pro en lista blanca; escenario adoptado: publicación asistida con confirmación humana. Implementación pendiente (sprint 2).
