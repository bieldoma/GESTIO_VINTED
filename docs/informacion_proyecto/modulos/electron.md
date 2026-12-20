# Módulo Electron

## Responsabilidad

Aplicación de escritorio para Windows (`.exe`) que muestra la misma interfaz web del servidor.

## Especificación

- Carpeta `electron/`; carga la URL del servidor central (no embebe base de datos ni lógica de negocio).
- Sesión persistente: la cookie se conserva al cerrar y reabrir.
- Sin claves ni secretos de IA o Vinted dentro de Electron.
- El servidor sigue funcionando aunque Electron esté cerrado.

## API

Ninguna propia; la interfaz usa `/api/v1` del servidor.

## Datos

Sin datos locales.

## Flujo

1. Se abre Electron → carga la URL del servidor.
2. Si no hay sesión, muestra login.
3. Navega igual que en el navegador.

## Permisos

Requiere sesión del usuario.

## Estado actual

Esqueleto creado en el plan 001: ventana que carga `ORIGEN_WEB` en desarrollo o `frontend/dist/index.html`, sin acceso a Node desde el renderer. Distribución `.exe` y sesión persistente pendientes (sprint 2).
