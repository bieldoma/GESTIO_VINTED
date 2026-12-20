# Stack

Versiones principales. Los parches exactos se fijan al crear el esqueleto y se anotan aquí.

## Backend

| Pieza | Versión |
| --- | --- |
| Node.js | 24 LTS (gestionado con fnm, `.node-version`) |
| TypeScript | 5, modo `strict` |
| Express | 5 |
| pnpm | 10 (workspaces) |
| Módulos | ESM (`import`) |
| Drizzle ORM + drizzle-kit | última estable al crear el esqueleto |
| Zod | 4 |
| Pino | última estable |
| WebSocket | `ws` |
| ESLint / Prettier | ESLint 9 + Prettier |

## Frontend

| Pieza | Versión |
| --- | --- |
| Vue | 3 |
| Vite | última estable |
| Pinia | última estable |
| Vue Router | 4 |
| Tailwind CSS | 4 |
| Tests | Vitest + Vue Test Utils |

## Escritorio

| Pieza | Versión |
| --- | --- |
| Electron | última estable |

Carga la URL del servidor; no empaqueta lógica de negocio.

## Datos y entorno

| Pieza | Versión |
| --- | --- |
| PostgreSQL | 17 (`postgres:17`) |
| Docker Desktop | Compose v2 (desarrollo en Windows 11) |
| fnm | gestor de versión de Node |

## Tests

| Tipo | Herramienta |
| --- | --- |
| Backend | Vitest + Supertest |
| Cliente (E2E) | Playwright, ejecutado por el subagente tester con Playwright MCP |

Base de datos de test separada `gestio_vinted_test`, con migraciones aplicadas. IA y Vinted siempre con mocks en tests.

## Variables de entorno

Documentadas sin valores en `.env.example`:

| Variable | Uso |
| --- | --- |
| `NODE_ENV` | Entorno (`development`, `test`, `production`). |
| `PORT` | Puerto del servidor (3000 en desarrollo y en contenedor). |
| `DATABASE_URL` | Conexión a PostgreSQL. |
| `DATABASE_URL_TEST` | Conexión a la base de datos de test. |
| `FOTOS_DIR` | Carpeta de fotos (`datos/fotos`). |
| `OPENCODE_API_KEY` | Clave de IA (solo servidor). |
| `OPENCODE_BASE_URL` | URL base del servicio de IA. |
| `OPENCODE_MODELO_VISION` | Modelo para analizar imágenes. |
| `OPENCODE_MODELO_TEXTO` | Modelo para texto. |
| `CLAVE_CIFRADO` | Clave para cifrar credenciales Vinted. |
| `ORIGEN_WEB` | Origen permitido del frontend. |

Los secretos van en `.env`, fuera de git. Las credenciales de Vinted se guardan cifradas en base de datos.

## Comandos

En la raíz del repositorio:

| Acción | Comando |
| --- | --- |
| Instalar | `pnpm install` |
| Arrancar en desarrollo | `pnpm dev` |
| Tests | `pnpm test` |
| Lint | `pnpm lint` |
| Build frontend | `pnpm build` |

## Producción

Pendiente de decidir antes de cerrar el MVP. Supuesto provisional: servidor Linux propio o VPS con Docker Compose.
