# Módulo Fotos

## Responsabilidad

Almacenar las fotografías originales y procesadas de cada prenda en el servidor central.

## Especificación

- Subida desde cámara, galería u ordenador; varias por prenda (máximo 10, 15 MB cada una).
- Reordenar, eliminar (borrado lógico) y seleccionar cuáles van al anuncio.
- Originales siempre se conservan; procesadas se guardan aparte.
- Ruta en disco: `datos/fotos/<prendaId>/originales/<fotoId>.<ext>` y `.../procesadas/<fotoId>.<ext>`. En base de datos se guarda la ruta relativa.
- Las herramientas opcionales de edición (fondo, luz, recorte, calidad) nunca alteran colores, tejidos, estampados ni ocultan defectos.
- El usuario elige qué herramientas aplicar; si no elige ninguna, no se modifica nada.

## API

| Método | Ruta | Descripción |
| --- | --- | --- |
| POST | `/api/v1/prendas/:id/fotos` | Subir una o varias fotos. |
| DELETE | `/api/v1/fotos/:id` | Borrado lógico. |
| PATCH | `/api/v1/fotos/:id` | Orden, selección para anuncio. |
| POST | `/api/v1/fotos/:id/procesar` | Aplicar herramienta opcional. |

## Datos

`fotos` (id, prenda_id, tipo [`original`|`procesada`], foto_origen_id, ruta, orden, seleccionada, eliminado_en, creado_en, actualizado_en). Volumen Docker `datos/fotos`.

## Flujo

1. Usuario sube fotos → se guardan como originales.
2. Opcionalmente aplica herramientas → se crea versión procesada.
3. Selecciona las que irán al anuncio.

## Permisos

Solo el usuario autenticado.

## Estado actual

Base definida. Implementación pendiente (plan 001).
