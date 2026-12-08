# Web System Development Final Project

**Students:** Manuel Vázquez Lanas and Marcos Galán Gómez

## 1. About the project

This is a simple task manager made for our Web System Development course. Each user has their own account and can manage their own tasks.

**Main features:**

- Register, log in and log out.
- Create, view, edit, complete and delete tasks.
- Organize tasks into high, medium and low priority sections.
- Save users and tasks in PostgreSQL.
- Show basic form errors and loading messages.

## 2. Technologies

- **Frontend:** React, Vite, React Router, Axios and CSS.
- **Backend:** Node.js, Express, Zod, bcrypt and JWT.
- **Database:** PostgreSQL with the `pg` library.

The `frontend` folder contains the pages and components. The `backend` folder contains the API, validation, authentication and SQL queries.

## 3. How to run it locally

You need **Node.js 22 or newer**, **npm** and **PostgreSQL** running. You can use an existing local PostgreSQL database.

If you do not already have PostgreSQL running, one option is Docker:

```powershell
docker run --name wsd-final-db -e POSTGRES_PASSWORD=postgres123 -p 5432:5432 -d postgres:16
```

### Backend (Terminal 1)

From the `final-project` folder:

```powershell
cd backend
Copy-Item .env.example .env
notepad .env
npm install
npm run seed
npm run dev
```

In `.env`, check the PostgreSQL settings (`DB_HOST`, `DB_PORT`, `DB_USER`, `DB_PASSWORD`, `DB_NAME`). If you used the Docker command above, set `DB_PASSWORD=postgres123` and `DB_NAME=postgres`. Also set a private `SECRET` with at least 32 characters.

`npm run seed` creates the database tables. The database itself must already exist.

### Frontend (Terminal 2)

Open another terminal in the `final-project` folder:

```powershell
cd frontend
Copy-Item .env.example .env
npm install
npm run dev
```

Open **http://localhost:5173** in your browser. The backend runs on **http://localhost:3000**.

To test the app: **register -> log in -> create a task -> change its priority -> complete it -> delete it -> log out**.

## 4. Environment variables

The `.env.example` files are templates.

**Development and production:** In development we use localhost and `npm run dev`. In production we would use the real website, API and database settings. The frontend would use `npm run build`. The backend's `npm start` script expects the variables set in the environment in which it is run. We only run the project locally for this course.

## 5. Database structure

The database has two related tables:

```text
users                          tasks
---------------------          ----------------------
id (PK)  -------------------<   user_id (FK -> users.id)
username (UNIQUE)              id (PK)
password_hash                  title
created_at                     description
                               completed
                               priority
                               created_at
```

This is a **one-to-many (1:N)** relationship: one user can have many tasks, but each task belongs to one user. Deleting a user also deletes their tasks (`ON DELETE CASCADE`). The SQL is in `backend/db/schema.sql` and is run by `npm run seed`. Queries use parameters like `$1` and `$2` instead of joining user input into SQL strings.

## 6. API documentation

Base URL: `http://localhost:3000/api`

| Method   | Endpoint     | Purpose              | Success         |
| -------- | ------------ | -------------------- | --------------- |
| `POST`   | `/signup`    | Register a user      | `201`           |
| `POST`   | `/login`     | Log in and get a JWT | `200`           |
| `GET`    | `/profile`   | Get current user     | `200`           |
| `GET`    | `/tasks`     | Get all my tasks     | `200`           |
| `GET`    | `/tasks/:id` | Get one task         | `200`           |
| `POST`   | `/tasks`     | Create a task        | `201`           |
| `PUT`    | `/tasks/:id` | Update a task        | `200`           |
| `DELETE` | `/tasks/:id` | Delete a task        | `204` (no body) |

### Request and response examples

**Register:** `POST /signup`

```json
{ "username": "student1", "password": "Student123" }
```

Response (`201`):

```json
{ "id": 1, "username": "student1" }
```

Passwords need at least 8 characters, one uppercase letter, one lowercase letter and one number. The database only stores the password hash.

**Login:** `POST /login` with the same username and password.

Response (`200`):

```json
{ "token": "YOUR_JWT_TOKEN", "id": 1, "username": "student1" }
```

For `/profile` and all `/tasks` endpoints, send this header:

```http
Authorization: Bearer YOUR_JWT_TOKEN
```

**Profile:** `GET /profile` returns a user object such as `{"id":1,"username":"student1"}`.

**Create task:** `POST /tasks`

```json
{
  "title": "Study React",
  "description": "Review hooks",
  "completed": false,
  "priority": "alta"
}
```

Response (`201`), example:

```json
{
  "id": 1,
  "title": "Study React",
  "description": "Review hooks",
  "completed": false,
  "priority": "alta",
  "created_at": "2026-12-07T10:00:00.000Z"
}
```

- `GET /tasks` returns an array of task objects; `GET /tasks/1` returns one task object.
- `PUT /tasks/1` takes the same four editable fields (`title`, `description`, `completed`, `priority`) and returns the updated task.
- `DELETE /tasks/1` returns `204` with no body.
- Priority values in the API are `alta`, `media` and `baja`.

Errors return JSON such as `{"error":"Tarea no encontrada"}`. Common error codes are `400` (invalid data), `401` (not authenticated), `404` (not found) and `409` (username already taken).
