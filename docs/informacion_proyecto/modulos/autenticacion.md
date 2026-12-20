# Módulo Autenticación

## Responsabilidad

Sesiones del único usuario de la aplicación. Independiente de Vinted.

## Especificación

- Login con usuario y contraseña; contraseña con hash (bcrypt/argon2), nunca en claro.
- Sesión = token aleatorio opaco; en base de datos solo se guarda su hash en `sesiones`.
- Cookie `httpOnly`, `SameSite=Lax`, 30 días renovables al usarse.
- Revocación manual de sesiones desde ajustes.
- Todos los endpoints salvo `/auth/login` y `/salud` exigen sesión válida.

## API

| Método | Ruta | Descripción |
| --- | --- | --- |
| POST | `/api/v1/auth/login` | Inicia sesión. Límite 10 intentos / 15 min. |
| POST | `/api/v1/auth/logout` | Cierra la sesión actual. |
| GET | `/api/v1/auth/sesion` | Sesión actual. |
| DELETE | `/api/v1/auth/sesiones/:id` | Revoca una sesión. |

## Datos

`usuarios` (id, email, hash_contrasena, creado_en, actualizado_en), `sesiones` (id, usuario_id, token_hash, expira_en, creado_en).

## Flujo

1. Usuario envía credenciales.
2. Se verifica hash y se crea sesión.
3. Se devuelve cookie; el resto de peticiones la reenvían.

## Permisos

Solo el usuario autenticado. Las sesiones de otros dispositivos se listan y revocan.

## Estado actual

Base definida. Implementación pendiente (plan 001).
