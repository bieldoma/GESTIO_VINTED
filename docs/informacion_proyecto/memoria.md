# Memoria

## Estado

**Base aprobada.**

- Fecha: 2026-12-20
- Plan activo: `plan/000-base`
- Entrevista: bloques A a L cerrados.

## Historial de planes

| Plan | Nombre | Estado | Fecha |
| --- | --- | --- | --- |
| 000 | Documentación base | aprobada | 2026-12-20 |

## Pendientes conocidos

- Vinted: la API oficial (Pro Integrations) existe, pero está restringida a empresas Pro incluidas en lista blanca; sin ese acceso no hay publicación ni lectura automática de ventas/pedidos confirmada para las cuentas del usuario. Escenario adoptado: publicación asistida con confirmación humana; Piloterr solo compara precios (lectura pública, 100 créditos por llamada). Queda comprobar si se solicita acceso Pro para pasar a publicación real. Ver `docs/planes/001-fundamentos/informe-viabilidad.md`.
- OpenCode: API Zen confirmada con modelos multimodales (entrada de imágenes) y facturación por petición. Queda fijar los IDs de modelo y los límites de coste reales del MVP antes de cerrar el alcance; los valores de `OPENCODE_BASE_URL`, `OPENCODE_MODELO_VISION` y `OPENCODE_MODELO_TEXTO` son propuestas pendientes de validar en el despliegue.
- Decidir entorno de producción antes de cerrar el MVP.
