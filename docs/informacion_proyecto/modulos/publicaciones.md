# Módulo Publicaciones

## Responsabilidad

Gestionar el anuncio de cada prenda: borrador, revisión, publicación, edición, retirada y archivo.

## Especificación

- Un anuncio por prenda y cuenta Vinted.
- Estados: `borrador`, `publicada`, `retirada`, `archivada`, `error_publicacion`.
- Publicar solo tras confirmación expresa del usuario en la pantalla de revisión.
- Si la publicación falla, la prenda sigue en borrador, el error queda visible y en `actividad`.
- Editar título, descripción, precio, fotos y atributos; cada cambio se sincroniza con Vinted.
- La integración real con Vinted está pendiente de validar (ver `docs/plan.md`).

## API

| Método | Ruta | Descripción |
| --- | --- | --- |
| GET | `/api/v1/publicaciones` | Listar publicaciones. |
| GET/PATCH | `/api/v1/prendas/:id/anuncio` | Ver y editar anuncio/borrador. |
| POST | `/api/v1/prendas/:id/publicar` | Confirmar y publicar en la cuenta elegida. |
| POST | `/api/v1/publicaciones/:id/retirar` | Retirar en Vinted. |
| POST | `/api/v1/publicaciones/:id/archivar` | Archivar. |

## Datos

`anuncios` (id, prenda_id, cuenta_id, titulo, descripcion, atributos, precio_publicado, estado, publicacion_vinted_id, ultimo_error, publicado_en, creado_en, actualizado_en).

## Flujo

1. Revisar anuncio y elegir cuenta.
2. Confirmar → se intenta publicar.
3. Se registra resultado y estado; si falla, se muestra el error.

## Permisos

Solo el usuario autenticado. Nunca publicación automática.

## Estado actual

Base definida. Depende de la viabilidad de la integración con Vinted.
