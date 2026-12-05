// Módulo 07: almacenamiento en memoria, sin base de datos.
const users = [];
let nextId = 1;

// Devuelve también el hash internamente, nunca directamente al cliente.
export function getUserByUsername(username) {
  return users.find((user) => user.username === username) ?? null;
}

export function createUser({ username, passwordHash }) {
  const user = {
    id: nextId++,
    username,
    passwordHash,
  };

  users.push(user);
  return user;
}
