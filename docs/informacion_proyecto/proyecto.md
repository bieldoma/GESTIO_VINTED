# Proyecto: Gestio Vinted

## Objetivo

Aplicación privada de gestión integral de ventas de ropa en Vinted: desde la fotografía de una prenda hasta su publicación, venta, envío y beneficio, con un servidor central que trabaja sin clientes conectados.

## Usuarios

- Un único usuario propietario, con un único inicio de sesión.
- Puede administrar varias cuentas Vinted desde esa sesión.
- Sin roles ni otros usuarios.

## Plataforma

- Servidor central con lógica de negocio, PostgreSQL, fotos, integraciones, sincronización y tareas.
- Una sola interfaz web responsive (Vue 3) accesible desde navegador en móvil y desde Electron en Windows.
- Los clientes no guardan datos propios: todo vive en el servidor.

## Funcionalidades

1. Autenticación propia con sesión persistente y revocable.
2. Gestión de una o varias cuentas Vinted con credenciales cifradas.
3. Inventario de prendas con SKU único, ubicación física, estados e histórico.
4. Fotografías originales y procesadas por prenda, conservando siempre las originales.
5. Análisis de fotos con IA: características identificadas, inferidas o desconocidas, sin inventar datos.
6. Generación de anuncio (título, descripción, atributos) y precio recomendado con razonamiento.
7. Preferencias de publicación de la IA, generales y por marca o categoría.
8. Publicación en Vinted tras confirmación expresa; borradores recuperables.
9. Detección de ventas, creación de pedidos y seguimiento de envíos.
10. Finanzas por prenda y globales: ingresos, costes, comisiones, beneficio y margen.
11. Dashboard global y por cuenta con filtros y comparativas.
12. Notificaciones internas y push.
13. Registro de actividad y errores de toda la plataforma.
14. Sincronización automática con Vinted, idempotente y con reintentos.
15. Actualización en tiempo real de la interfaz por WebSocket.
16. Publicación múltiple en lote (fuera del MVP).
17. Análisis de baja rotación y recomendaciones de precio (fuera del MVP).

## Fuera del alcance

- Chat o mensajería con compradores, perfiles de compradores, funciones sociales.
- Marketplace propio, compra de ropa u otras plataformas de venta.
- Modificación artificial de las prendas en las fotos.
- Publicación o cambio de precio sin aprobación humana.
- Copias de seguridad automáticas como funcionalidad del producto.

## Idioma de los documentos

Todos los `.md` del proyecto se escriben en español. La interfaz y los mensajes visibles para el usuario van en catalán. Detalle en `convenciones.md`.

## Decisiones

| Fecha | Bloque | Decisión | Origen |
| --- | --- | --- | --- |
| 2026-12-20 | A | Un solo usuario propietario, sin roles. | respuesta |
| 2026-12-20 | A | Investigar viabilidad de Vinted y OpenCode antes de cerrar el alcance del MVP. | respuesta |
| 2026-12-20 | B | Documentación `.md` en español; interfaz en catalán. | respuesta |
| 2026-12-20 | B | Errores visibles de la interfaz en catalán. | supuesto (forma parte de la interfaz) |
| 2026-12-20 | B | Comentarios, identificadores y nombres de archivo y carpeta en español. | respuesta |
| 2026-12-20 | B | Logs, errores técnicos de API y tests en catalán; commits en español con tipo en inglés. | respuesta |
| 2026-12-20 | C | Nomenclatura según `convenciones.md`. | respuesta |
| 2026-12-20 | D | Un único repositorio con backend, frontend, Electron y tests. | respuesta |
| 2026-12-20 | E | Node 24 LTS, TypeScript 5 strict, Express 5, pnpm 10, ESM, Drizzle, Zod 4, Pino. | respuesta |
| 2026-12-20 | E | Versiones exactas fijadas al crear el esqueleto. | supuesto (se fijan en la primera tarea) |
| 2026-12-20 | F | Vue 3 + Vite (SPA), Pinia, Vue Router 4, Tailwind CSS 4, Vitest. | respuesta |
| 2026-12-20 | G | REST JSON + WebSocket con `ws` nativo, prefijo `/api/v1`, sesión por cookie. | respuesta |
| 2026-12-20 | G | WebSocket solo servidor → cliente, eventos del MVP acordados. | respuesta |
| 2026-12-20 | H | PostgreSQL 17; venta y pedido en la tabla `pedidos`; borrado lógico solo en auxiliares. | respuesta |
| 2026-12-20 | H | Fotos en disco por prenda y tipo; seeds solo con el usuario. | respuesta |
| 2026-12-20 | I | El análisis de IA se lanza manualmente; si publicar falla, la prenda queda en borrador con el error visible. | respuesta |
| 2026-12-20 | J | Vitest + Supertest, Playwright MCP, base de datos de test separada y mocks de IA y Vinted. | respuesta |
| 2026-12-20 | K | Desarrollo en Windows 11 con Docker Desktop y fnm. | respuesta |
| 2026-12-20 | K | Producción: servidor Linux propio con Docker, a decidir antes de cerrar el MVP. | supuesto |
| 2026-12-20 | Vinted | Piloterr solo aporta datos públicos de solo lectura (comparar precios), no publica ni lee ventas propias. | respuesta |
