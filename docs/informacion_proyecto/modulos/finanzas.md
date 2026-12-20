# Módulo Finanzas

## Responsabilidad

Control económico por prenda y global: ingresos, costes, comisiones, gastos, beneficio neto, margen y dinero pendiente.

## Especificación

- Ingresos = precio final de ventas.
- Costes = coste de adquisición + comisiones + gastos del pedido.
- Beneficio neto y margen calculados de forma transparente y desglosable.
- No confundir importe de venta con dinero recibido.
- Costes no disponibles desde Vinted se introducen a mano.
- Estadísticas: ingresos, beneficio total y mensual, por cuenta, margen medio, precio medio, evolución mensual, comparativas, prendas/categorías/marcas más rentables.

## API

| Método | Ruta | Descripción |
| --- | --- | --- |
| GET | `/api/v1/finanzas/resumen` | Resumen con filtros cuenta/periodo. |
| GET | `/api/v1/prendas/:id/rentabilidad` | Rentabilidad individual. |

## Datos

Se calcula a partir de `pedidos` y `gastos_pedido`; las agregaciones usan SQL directo. No hay tabla financiera propia.

## Flujo

1. Pedido con precio final y gastos.
2. Cálculo de beneficio y margen.
3. Consulta en dashboard y ficha de prenda.

## Permisos

Solo el usuario autenticado.

## Estado actual

Base definida. Implementación pendiente (plan 001).
