# Informe de viabilidad - Vinted y OpenCode

- Plan: 001-fundamentos
- Tarea: T004
- Fecha: 2026-12-20
- Fuentes consultadas el 2026-12-20; se cita la URL de cada fuente junto al dato.

## Vinted

### Confirmado

- Existe una API oficial, **Vinted Pro Integrations** ([documentación](https://pro-docs.svc.vinted.com/), v0.409.2). Cubre gestión de artículos (crear, actualizar, eliminar, listar y consultar estado; lotes de hasta 100), ontologías para mapear categorías, tallas y colores, gestión de pedidos (`GET /api/v1/orders`, `GET /api/v1/orders/{id}`, cancelación, `GET /api/v1/orders/{id}/shipment` y etiqueta de envío) y webhooks de eventos como `ITEM_SOLD`.
- Hosts documentados: `https://pro.svc.vinted.com` (producción) y `https://pro-public-sandbox.svc.vinted.com` (dev), con token distinto para cada entorno. Autenticación: token dividido en access key y signing key, cabeceras `X-Vpi-Access-Key` y `X-Vpi-Hmac-Sha256` con firma HMAC-SHA256. Límite inicial de 500 artículos activos por cuenta. Las respuestas `429` incluyen `Retry-After` y separan el cupo de lectura del de escritura.
- El acceso está restringido: solo empresas **Vinted Pro incluidas en lista blanca** pueden entrar en el portal y llamar a la API ([documentación](https://pro-docs.svc.vinted.com/)).
- Los [Términos y Condiciones de Vinted](https://www.vinted.com/terms_and_conditions) (versión 08-10-2026) prohíben usar herramientas software externas (bots, scraping, crawling, spiders) salvo autorización, hacer data mining / screen scrape / crawlear el sitio, y borrar y volver a publicar artículos en bloque. Las medidas incluyen aviso, retirada de anuncios y bloqueo temporal o definitivo de la cuenta, con retirada de los artículos del catálogo.
- Piloterr documenta tres endpoints de solo lectura sobre datos públicos, con cabecera `x-api-key`: `GET https://api.piloterr.com/v2/vinted/user/info` ([fuente](https://docs.piloterr.com/vinted-user-info)), `GET https://api.piloterr.com/v2/vinted/item` ([fuente](https://docs.piloterr.com/vinted-item)) y `GET https://api.piloterr.com/v2/vinted/search` ([fuente](https://docs.piloterr.com/vinted-search)). Los tres cuestan **100 créditos por llamada** (también un `404`). Devuelven perfil de vendedor, detalle de anuncio y búsqueda de anuncios; no publican ni consultan las ventas propias del usuario.

### No confirmado

- Que las cuentas del usuario sean elegibles o estén incluidas en la lista blanca de Vinted Pro. Sin esa inclusión, la publicación y la lectura automáticas de ventas/pedidos propios no están disponibles, aunque la API exista.
- Que la API interna no documentada de Vinted o la automatización de navegador sean autorizadas: los términos citados las prohíben salvo autorización expresa, y no se ha encontrado esa autorización publicada. Suponen riesgo de bloqueo de cuenta y de retirada de anuncios.
- Que Piloterr permita identificar las ventas propias: el perfil público es un objeto público y su campo `email` aparece nulo en la respuesta documentada. No es fuente de pedidos propios.

### Recomendación para el sprint 2

Adoptar la **publicación asistida** como escenario por defecto: la aplicación prepara el borrador (foto, título, descripción, atributos y precio) y la persona lo revisa y publica manualmente en Vinted; las ventas y pedidos propios se registran o importan manualmente, sin prometer sincronización automática. Usar Piloterr únicamente para comparar precios de mercado, presupuestando 100 créditos por consulta. No usar la API interna ni automatizar el navegador con la sesión del usuario. Solo pasar a **publicación real** con la API de Vinted Pro si se confirma por escrito el acceso Pro incluido en lista blanca para las cuentas del usuario; entonces sí son viables la publicación, edición y lectura de pedidos.

## OpenCode

### Confirmado

- La clave de API (`OPENCODE_API_KEY` en el proyecto) se envía como `Authorization: Bearer` y da acceso a la pasarela OpenCode Zen. Base confirmada: `https://opencode.ai/zen/v1`, con catálogo en `GET https://opencode.ai/zen/v1/models` ([documentación de Docker](https://docs.docker.com/ai/docker-agent/providers/opencode-zen/); consulta directa al catálogo el 2026-12-20: 140 modelos).
- El catálogo consultado confirma modelos de chat con **entrada de imagen** (multimodal), entre otros `deepseek-v4.1-flash` (jpeg, png, gif, webp; 1.000.000 tokens de contexto), `hy4` (jpeg, png, webp, gif; 1.048.576 tokens), `qwen3.8-flash`, `claude-haiku-5-5` (también PDF) y `gemini-3.8-flash`. Los modelos de generación de imagen (`gpt-image-2.5-sunburst`, `gemini-nano-banana-3`, etc.) son otra categoría (`type: image`), no aparecen en `/models` y tienen endpoints propios ([documentación oficial de modelos](https://opencode.ai/docs/console/models/)).
- Endpoints documentados por familia: `https://opencode.ai/inference/openai/v1/chat/completions` (DeepSeek, Hy4, Qwen Omni y otros), `https://opencode.ai/inference/anthropic/v1/messages` (Claude), `https://opencode.ai/inference/google/v1beta/models/<id>` (Gemini) y `https://opencode.ai/inference/openai/v1/responses` (GPT). No todos los modelos usan el mismo endpoint ([documentación oficial](https://opencode.ai/docs/console/models/)).
- Facturación por petición y modelo (precio por 1M de tokens); existen modelos gratuitos (`hy4-flash-free`, `deepseek-v4.1-flash-free`, `nemotron-3.5-super-vl-free`). La documentación indica que los modelos chat gratuitos requieren el cliente OpenCode y que otros clientes deben usar modelos de pago ([documentación oficial](https://opencode.ai/docs/console/models/)).
- Las variables `OPENCODE_BASE_URL`, `OPENCODE_MODELO_VISION` y `OPENCODE_MODELO_TEXTO` están definidas en el proyecto en `docs/informacion_proyecto/stack.md`, junto a `OPENCODE_API_KEY`.

### No confirmado

- Los valores definitivos de esas tres variables en el despliegue. Propuesta, no dato externo: `OPENCODE_BASE_URL=https://opencode.ai/zen/v1`, `OPENCODE_MODELO_VISION=deepseek-v4.1-flash` y `OPENCODE_MODELO_TEXTO=deepseek-v4.1-flash` (acepta texto e imágenes). Cualquier otro ID debe comprobarse antes en `GET https://opencode.ai/zen/v1/models`.
- Que `hy4-flash` sea un ID de catálogo utilizable directamente: en la consulta al catálogo aparecen `hy4` y `hy4-flash-free`, no `hy4-flash`. No asumirlo como modelo de API sin verificarlo.
- Un límite fijo de peticiones por minuto para una clave concreta: la documentación consultada no publica una cifra. Tampoco el coste final del MVP, porque los precios y la disponibilidad de modelos cambian (la tabla de referencia advierte de modelos retirados). Medir con un piloto antes de fijar presupuesto.
