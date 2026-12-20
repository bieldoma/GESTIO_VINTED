# Módulo IA

## Responsabilidad

Análisis de fotos, generación de anuncios, recomendación de precios, preferencias de estilo y análisis financiero/de rotación. La IA propone; el usuario aprueba.

## Especificación

- Análisis manual con botón «Analizar con IA» a partir de las fotos de la prenda.
- Identifica tipo, marca, categoría, color, talla/modelo/material solo si hay confianza; distingue identificado, inferido y desconocido. Nunca inventa datos.
- Genera título, descripción, atributos y precio recomendado; todo editable.
- Precio: razonamiento explícito y datos usados; no usa solo precios publicados si hay ventas reales. Comparables de mercado vía Piloterr (solo lectura).
- Preferencias en dos niveles: generales y específicas por marca o categoría. Editables por el usuario.
- Nunca cambia precios ni publica por su cuenta.
- API key de OpenCode solo en backend; el frontend nunca la ve.
- Cada operación de IA queda en `actividad` (operación, resultado, error).

## API

| Método | Ruta | Descripción |
| --- | --- | --- |
| POST | `/api/v1/prendas/:id/analizar` | Analiza fotos. |
| POST | `/api/v1/prendas/:id/anuncio/generar` | Genera anuncio. |
| POST | `/api/v1/prendas/:id/precio/recomendar` | Recomienda precio. |
| GET/PATCH | `/api/v1/preferencias-ia` | Preferencias generales y específicas. |

## Datos

`preferencias_ia` (id, ambito [`general`|`marca`|`categoria`], clave, valor, eliminado_en, creado_en, actualizado_en), `recomendaciones_precio` (id, prenda_id, precio_actual, precio_recomendado, motivo, datos_usados, estado, eliminado_en, creado_en, actualizado_en).

## Flujo

1. Usuario pulsa analizar → respuesta con campos marcados como identificado/inferido/desconocido.
2. Genera anuncio consultando preferencias.
3. Recomienda precio con motivo.
4. Usuario revisa y edita.

## Permisos

Solo el usuario autenticado. La API key se configura en `.env`.

## Estado actual

Base definida. OpenCode investigado en el plan 001 (`docs/planes/001-fundamentos/informe-viabilidad.md`): API Zen confirmada con modelos multimodales y facturación por petición; pendiente fijar modelos, límites de coste e implementación (sprint 2).
