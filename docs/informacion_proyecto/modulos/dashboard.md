# Módulo Dashboard

## Responsabilidad

Pantalla principal con el estado del negocio: global (todas las cuentas) e individual por cuenta.

## Especificación

- Indicadores: prendas registradas, publicaciones activas, vendidas, pedidos pendientes/enviados/entregados, ingresos, beneficio acumulado y mensual, comparativa con periodo anterior, evolución de ventas y beneficios, precio medio, tiempo medio hasta vender.
- Análisis: marcas más vendidas, categorías más rentables, prendas más rentables, prendas con muchos días publicadas, baja rotación.
- Filtros: cuenta, fecha, periodo, categoría, marca, estado.
- Dashboard individual por cuenta con enlace al global.

## API

| Método | Ruta | Descripción |
| --- | --- | --- |
| GET | `/api/v1/dashboard` | Datos globales con filtros. |
| GET | `/api/v1/dashboard/cuenta/:cuentaId` | Datos de una cuenta. |

## Datos

Consultas SQL de agregación sobre `prendas`, `anuncios` y `pedidos`.

## Flujo

1. Usuario entra al dashboard.
2. Aplica filtros.
3. Cambia entre vista global y de cuenta.

## Permisos

Solo el usuario autenticado.

## Estado actual

Base definida. Implementación pendiente (plan 001).
