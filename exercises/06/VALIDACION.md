# Auditoría del ejercicio 06 (02/12/2026)

Fuentes: diapositivas 41 y 42 del documento `module06.pdf` y el proyecto inicial entregado en `06.zip`.

## Comprobaciones reales

- **Correcto:** las comprobaciones estáticas del código, las dependencias y las funciones indicadas abajo pasan.
- **Correcto:** `node --check` pasa en todos los archivos JavaScript.
- **Correcto:** `npm ci --offline --dry-run` reconoce el grafo del package-lock sin errores de coherencia.
- **No ejecutado:** pruebas HTTP reales con PostgreSQL. Este entorno no tiene PostgreSQL ni las dependencias instaladas, y la descarga de Zod desde el registro npm falló por DNS (`EAI_AGAIN`, `ENOTCACHED`).
- **Pendiente en el equipo local:** ejecutar `npm ci`, `npm run seed`, `npm run dev`, peticiones `requests/books.http` y `npm test` con PostgreSQL operativo y `.env` privado.
- **No comprobable en un ZIP:** historial real de ramas, commits, merge y PR de ambos estudiantes.

## Checklist de código

- [x] No se han tocado index.js de Marcos
- [x] No se ha tocado el HTML de Marcos
- [x] Se conservan las peticiones GET originales
- [x] Se mantiene GET /books y GET /books/:id
- [x] Se conserva la función parseId
- [x] Express y pg configurados
- [x] Se añade Zod
- [x] Zod en lockfile y manifiesto
- [x] Puerto 3000
- [x] Inicio npm run dev
- [x] Seed npm run seed
- [x] Tabla PostgreSQL con SERIAL e INTEGER
- [x] Pool pg con DB_*
- [x] Conserva compatibilidad PG*
- [x] Se ignora .env
- [x] Body JSON en Express
- [x] Página HTML estática
- [x] Zod título y autor no vacíos
- [x] Zod año entero y rango PostgreSQL
- [x] POST devuelve 201 o 400
- [x] Inserción parametrizada con RETURNING
- [x] DELETE parametrizado y rowCount
- [x] DELETE 204 vacío o 404 JSON
- [x] Middleware 404 propio
- [x] Gestión de JSON malformado con 400
- [x] Gestión de errores de servidor con 500 JSON
- [x] Middleware errores con cuatro argumentos y next
- [x] Orden de middlewares correcto
- [x] Seed inserta al menos 3 ejemplos
- [x] Peticiones manuales REST Client
- [x] Pruebas HTTP Node incluidas
- [x] Tests no destruyen datos ajenos
- [x] Guía de defensa creada
- [x] Sintaxis app.js
- [x] Sintaxis index.js
- [x] Sintaxis db.js
- [x] Sintaxis tests/books.test.js
- [x] Sintaxis routes/bookRoutes.js
- [x] Sintaxis controllers/bookController.js
- [x] Sintaxis schemas/bookSchema.js
- [x] Sintaxis db/seed.js
- [x] Sintaxis middlewares/errorMiddleware.js

Esta auditoría distingue deliberadamente entre comprobaciones estáticas y pruebas de ejecución: no debe interpretarse como certificación de que los tests HTTP han pasado.
