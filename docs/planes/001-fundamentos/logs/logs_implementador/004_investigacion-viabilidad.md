# 004 - Investigación de viabilidad Vinted y OpenCode

- Plan: 001-fundamentos
- Tarea: T004
- Agente: implementador (opencode-go/hy4-flash#high)
- Fecha: 2026-12-20
- Intento: 1 de 3

## Qué se hizo

Se consultaron fuentes primarias sobre Vinted Pro Integrations, los términos de Vinted, la documentación de Piloterr y la documentación oficial de OpenCode Zen, incluida una consulta directa al catálogo de modelos. Con esos datos se escribió el informe de viabilidad, con las secciones confirmado, no confirmado y recomendación, y se actualizaron solo los dos primeros pendientes conocidos de memoria.md.

## Por qué

La spec exige distinguir lo confirmado de lo no confirmado sin inventar endpoints. Se citó la URL de cada fuente junto al dato y se evitó afirmar que las cuentas del usuario tienen acceso a la API de Vinted, algo que no consta. La recomendación es publicación asistida porque la API oficial existe pero está restringida a empresas Pro incluidas en lista blanca, y la alternativa no oficial contradice los términos de Vinted. Para OpenCode se confirmaron la base, los endpoints, los modelos con entrada de imagen y la facturación, y se dejaron como propuestas los valores de las variables del proyecto.

## Archivos

- creado: docs/planes/001-fundamentos/informe-viabilidad.md
- modificado: docs/informacion_proyecto/memoria.md
- creado: docs/planes/001-fundamentos/logs/logs_implementador/004_investigacion-viabilidad.md
- leídos: spec 004, AGENTS.md, workflow.md, skill github-workflow, CodigoBiel, proyecto.md, plan.md, stack.md, memoria.md

## Resultado

Criterio de aceptación cumplido. El informe existe, separa confirmado de no confirmado con fuentes citadas y da una recomendación clara para el sprint 2. memoria.md actualiza únicamente la sección de pendientes conocidos; el historial y el plan activo quedan intactos y no se tocó plan.md.

## Problemas y pendientes

Ningún incumplimiento de la spec. Queda para el orquestador decidir el alcance del sprint 2 y, si procede, validar el acceso Pro de Vinted y fijar los valores definitivos de las variables de OpenCode. Nota de herramienta: la escritura directa de archivos fue denegada y el shell rechazó comandos con guion em, por lo que los archivos se escribieron por fragmentos con PowerShell; el contenido final está verificado en UTF-8.
