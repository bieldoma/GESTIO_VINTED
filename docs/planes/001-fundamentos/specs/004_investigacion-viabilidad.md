# Spec T004 — Investigación de viabilidad Vinted y OpenCode

- Plan: 001-fundamentos
- Tarea: T004
- Subagente: implementador

## Objetivo

Documentar qué es viable técnicamente antes de cerrar el alcance del sprint 2.

## Requisitos

Escribir `docs/planes/001-fundamentos/informe-viabilidad.md` en español, corto, con dos secciones:

### Vinted

- Si existe API oficial de venta (publicar, editar, leer ventas y pedidos) y qué permisos da.
- Mecanismos no oficiales (API interna, automatización de navegador): riesgos de bloqueo de cuenta y condiciones de servicio.
- Piloterr (`/v2/vinted/user/info`, `/v2/vinted/item`, `/v2/vinted/search`): solo lectura de datos públicos, 100 créditos por solicitud; sirve para comparar precios de mercado, no para publicar ni consultar ventas propias.
- Conclusión: confirmado, no confirmado y recomendación de escenario (publicación real, publicación asistida o manual).

### OpenCode

- Qué permite la API key de OpenCode: endpoints, modelos, si admite imágenes (multimodal) y límites.
- Variables `OPENCODE_BASE_URL`, `OPENCODE_MODELO_VISION`, `OPENCODE_MODELO_TEXTO`.
- Conclusión: confirmado y no confirmado.

## Reglas

- No afirmar nada como confirmado sin fuente comprobada.
- No inventar endpoints.

## Criterios de aceptación

- El informe existe, separa confirmado de no confirmado y da una recomendación clara.
- `docs/informacion_proyecto/memoria.md` actualiza los pendientes conocidos.
