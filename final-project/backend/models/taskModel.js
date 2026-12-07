import pool from '../db/pool.js';

const fields = 'id, title, description, completed, priority, created_at';

export async function getTasks(userId) {
  const result = await pool.query(
    `SELECT ${fields} FROM tasks WHERE user_id = $1 ORDER BY created_at DESC, id DESC`,
    [userId]
  );
  return result.rows;
}

export async function getTaskById(id, userId) {
  const result = await pool.query(
    `SELECT ${fields} FROM tasks WHERE id = $1 AND user_id = $2`,
    [id, userId]
  );
  return result.rows[0] || null;
}

export async function createTask(userId, task) {
  const result = await pool.query(
    `INSERT INTO tasks (user_id, title, description, completed, priority)
     VALUES ($1, $2, $3, $4, $5) RETURNING ${fields}`,
    [userId, task.title, task.description, task.completed, task.priority]
  );
  return result.rows[0];
}

export async function updateTask(id, userId, task) {
  const result = await pool.query(
    `UPDATE tasks SET title = $1, description = $2, completed = $3, priority = $4
     WHERE id = $5 AND user_id = $6 RETURNING ${fields}`,
    [task.title, task.description, task.completed, task.priority, id, userId]
  );
  return result.rows[0] || null;
}

export async function deleteTask(id, userId) {
  const result = await pool.query(
    'DELETE FROM tasks WHERE id = $1 AND user_id = $2',
    [id, userId]
  );
  return result.rowCount > 0;
}
