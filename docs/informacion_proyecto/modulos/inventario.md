# Módulo Inventario

## Responsabilidad

Ficha de cada prenda que se quiere vender en Vinted, con SKU único, atributos, ubicación física, estado e histórico.

## Especificación

- SKU único generado automáticamente al crear la prenda (nunca se repite).
- Campos: marca, categoría, subcategoría, talla, color, modelo, estado de conservación, descripción, coste de adquisición, precio previsto, precio publicado, precio final, cuenta Vinted, ubicación.
- Ubicaciones gestionables (caja, armario, estantería...).
- Estados de inventario: `pendiente_publicacion`, `borrador`, `publicada`, `reservada`, `vendida`, `archivada`. Los estados de envío (`en_preparacion`, `enviada`, `entregada`) pertenecen al pedido.
- Cada cambio de estado queda en `actividad`.
- Una prenda vendida nunca se borra ni se elimina automáticamente.
- Los campos pueden variar según categoría mediante atributos flexibles.

## API

| Método | Ruta | Descripción |
| --- | --- | --- |
| GET/POST | `/api/v1/prendas` | Listar (filtros, paginación) y crear. |
| GET/PATCH | `/api/v1/prendas/:id` | Ficha y edición. |
| POST | `/api/v1/prendas/:id/archivar` | Archivar prenda. |
| GET/POST | `/api/v1/ubicaciones` | Listar y crear ubicaciones. |
| PATCH/DELETE | `/api/v1/ubicaciones/:id` | Editar / borrar lógico. |

## Datos

`prendas` (id, sku, cuenta_id, ubicacion_id, titulo, marca, categoria, subcategoria, talla, color, modelo, estado_conservacion, descripcion, coste_adquisicion, precio_previsto, precio_publicado, precio_final, estado, fecha_incorporacion, fecha_venta, creado_en, actualizado_en), `ubicaciones` (id, nombre, eliminado_en, creado_en, actualizado_en).

## Flujo

1. Crear prenda → se genera SKU.
2. Completar atributos y ubicación.
3. Subir fotos (módulo Fotos).
4. Preparar anuncio (módulos IA y Publicaciones).

## Permisos

Solo el usuario autenticado.

## Estado actual

Base definida. Implementación pendiente (plan 001).
