# Módulo Tiempo Real

## Responsabilidad

Notificar a los clientes conectados los cambios importantes mediante WebSocket.

## Especificación

- Librería `ws` nativa (sin Socket.IO).
- Endpoint: `GET /api/v1/ws` (upgrade).
- Autenticación por cookie de sesión en el handshake; si no es válida, 401.
- Salas gestionadas manualmente: `global` y una por `cuentaId`.
- Mensaje: `{ tipo, cuentaId, datos, fecha }` en JSON.
- Heartbeat ping/pong cada 30 s.
- Eventos del MVP: `sincronizacion:iniciada`, `sincronizacion:finalizada`, `sincronizacion:error`, `analisis:completado`, `anuncio:generado`, `precio:recomendado`, `venta:creada`, `pedido:actualizado`, `notificacion:nueva`.
- Dirección solo servidor → cliente; las acciones siguen siendo REST.
- Cliente: composable `useTiempoReal.ts` con reconexión exponencial; al reconectar, recarga los datos por REST.

## API

Canal `/api/v1/ws` (WebSocket). Sin endpoints REST propios.

## Datos

No hay tabla propia.

## Flujo

1. Cliente abre conexión con cookie.
2. Se suscribe a `global` y a la cuenta activa.
3. El servidor emite eventos cuando ocurre algo.

## Permisos

Requiere sesión válida.

## Estado actual

Base definida. Implementación pendiente (plan 001).
