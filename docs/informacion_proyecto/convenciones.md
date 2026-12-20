# Convenciones

## Idiomas

| Elemento | Idioma |
| --- | --- |
| Documentos `.md` | Español |
| Comentarios de código | Español |
| Identificadores (variables, funciones, clases, campos) | Español |
| Nombres de archivos y directorios | Español (salvo nombres impuestos por la herramienta) |
| Interfaz de usuario | Catalán |
| Mensajes de error visibles para el usuario | Catalán |
| Mensajes técnicos (logs y respuestas de API para desarrolladores) | Catalán |
| Descripciones de commits | Español; el tipo (`feat`, `fix`, `test`, `chore`) en inglés |
| Nombres y descripciones de tests | Catalán |

Nombres impuestos por la herramienta no se traducen: `package.json`, `tsconfig.json`, `App.vue`, `index.ts`, `Dockerfile`, etc.

## Nomenclatura

| Elemento | Formato | Ejemplo |
| --- | --- | --- |
| Componentes y páginas de frontend | PascalCase | `FichaPrenda.vue` |
| Composables | camelCase con prefijo `use` | `usePrendas.ts` |
| Stores de Pinia | camelCase con sufijo `Store` | `usePrendasStore.ts` |
| Archivos de backend | camelCase con sufijo de capa en español | `prendaRutas.ts`, `prendaControlador.ts`, `prendaServicio.ts`, `prendaRepositorio.ts`, `prendaModelo.ts` |
| Utilidades de backend | camelCase sin sufijo | `formatearFecha.ts` |
| Directorios | kebab-case | `cuentas-vinted/` |
| Rutas de la API | plural, kebab-case | `/api/v1/prendas`, `/api/v1/cuentas-vinted` |
| Parámetros de ruta y query | camelCase | `:prendaId`, `?cuentaId=` |
| Variables y funciones | camelCase | `precioFinal`, `calcularBeneficio()` |
| Clases, tipos e interfaces | PascalCase, sin prefijo `I` | `Prenda`, `Pedido`, `RespuestaError` |
| Constantes | UPPER_SNAKE_CASE | `MAX_FOTOS_PRENDA` |
| Campos JSON (petición y respuesta) | camelCase en español, igual que el código | `precioFinal` |
| Tablas de base de datos | snake_case plural en español | `prendas`, `cuentas_vinted` |
| Columnas de base de datos | snake_case en español | `precio_final`, `creado_en` |
| Variables de entorno | UPPER_SNAKE_CASE en inglés | `DATABASE_URL`, `OPENCODE_API_KEY` |
| Archivos de test | prefijo de tarea + kebab-case en catalán | `T001-calcular-benefici.test.ts` |
| Nombres de test | prefijo de tarea + descripción en catalán | `T001 calcula el benefici net` |

## Sufijos obligatorios

- Backend: `Rutas`, `Controlador`, `Servicio`, `Repositorio`, `Modelo` según la capa.
- Frontend: `use` en composables y `Store` en stores.

## Commits

Formato: `tipo(ámbito): descripción en español`.

- Tipos: `feat`, `fix`, `test`, `chore`, `docs`, `refactor`.
- Ámbito en español: `prendas`, `ia`, `plan 001`.

## Reglas de código

- TypeScript estricto; sin `any` implícito.
- Validación de entrada con Zod en las rutas.
- La lógica de negocio vive en los servicios, no en controladores ni repositorios.
- Comentarios solo cuando expliquen el porqué, en español.
- Errores de API con código `UPPER_SNAKE_CASE` en español y mensaje en catalán.
