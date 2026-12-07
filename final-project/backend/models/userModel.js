import pool from '../db/pool.js';

export async function findByUsername(username) {
  const result = await pool.query(
    'SELECT id, username, password_hash FROM users WHERE username = $1',
    [username]
  );
  return result.rows[0] || null;
}

export async function findById(id) {
  const result = await pool.query(
    'SELECT id, username FROM users WHERE id = $1',
    [id]
  );
  return result.rows[0] || null;
}

export async function createUser(username, passwordHash) {
  const result = await pool.query(
    'INSERT INTO users (username, password_hash) VALUES ($1, $2) RETURNING id, username',
    [username, passwordHash]
  );
  return result.rows[0];
}
