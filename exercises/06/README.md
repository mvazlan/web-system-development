# Exercise 06 — Books REST API with PostgreSQL

Ejercicio de las diapositivas 41–42 de **Module 06: Databases**.
Se parte de la API REST del módulo 05 y se sustituye el array en memoria por PostgreSQL.
Cada libro tiene `{ id, title, author, year }` y el identificador lo genera PostgreSQL.

## Endpoints del enunciado

| Ruta | Resultado | Errores |
|---|---|---|
| `GET /books` | 200 + array de libros | — |
| `POST /books` | 201 + libro creado | 400 si el libro no es válido |
| `GET /books/:id` | 200 + libro | 404 si no existe |
| `DELETE /books/:id` | 204 sin contenido | 404 si no existe |

## Comandos de las diapositivas

En la **página 3** el profesor arranca PostgreSQL con:

```powershell
docker run -e POSTGRES_PASSWORD=mysecretpassword -p 5432:5432 postgres
```

En otra terminal, las **páginas 4–5** muestran cómo acceder al contenedor:

```powershell
docker ps
docker exec -it ID_DEL_CONTENEDOR psql -U postgres postgres
```

Sustituye `ID_DEL_CONTENEDOR` por el identificador real que devuelve `docker ps`.
El ejemplo de Docker usa la base de datos `postgres`, que ya existe por defecto. Por eso
`.env.example` contiene `DB_NAME=postgres`: no hace falta inventar una instrucción
`CREATE DATABASE books` que no aparece en el procedimiento.

En `exercises/06/` copia `.env.example` a `.env` (el archivo `.env` **no se sube a GitHub**).
Los comandos del ejercicio y del temario son:

```powershell
npm install
npm run seed
npm run dev
```

`npm run seed` usa el archivo `db/populatedb.js` del tema (página 20), crea la tabla `books`
y añade tres libros. `npm run dev` arranca Express en el puerto **3000**.

Puedes visitar `http://localhost:3000/` (HTML estático) o `http://localhost:3000/books`
y usar `requests/books.http` con REST Client, como en el módulo 05.

## Archivos

- `index.js`: arranque en puerto 3000 (estructura del módulo 05).
- `app.js`: `express.json()`, HTML estático, rutas y middlewares.
- `db/pool.js`: `pg.Pool` leyendo `DB_HOST`, `DB_PORT`, `DB_USER`, `DB_PASSWORD`, `DB_NAME`.
- `db/populatedb.js`: crea la tabla y añade tres libros.
- `db/bookSchema.js`: validación Zod del `POST`.
- `models/bookModel.js`: SQL de lectura, creación y eliminación con parámetros `$1`, `$2`, etc.
- `routes/bookRoutes.js`: las cuatro rutas HTTP.
- `controllers/bookController.js`: códigos HTTP y respuestas JSON.
- `middlewares/`: ruta desconocida (404) y errores de petición.
- `public/index.html`: HTML estático de bienvenida.

Los libros permanecen en PostgreSQL después de reiniciar Node.js. El contenedor
PostgreSQL debe seguir existiendo para que los datos estén disponibles.

## Reparto original en pareja

Marcos desarrolló el servidor, la página estática, las rutas de lectura y la consulta
original a PostgreSQL. Manuel añadió POST/DELETE, Zod, los middlewares y el script seed.
Para ajustarse al temario, se adaptó la configuración de PostgreSQL a `DB_*`, se situó
el Pool en `db/pool.js`, se trasladaron las consultas a `models/bookModel.js`
y se hizo que el script seed creara la tabla, como indican las diapositivas. Conservad los commits y las ramas originales en GitHub.

**No forma parte del ejercicio:** React, despliegue en Render, autenticación,
una API PUT/PATCH ni una suite automática de pruebas.
