import { readFile } from "node:fs/promises";
import pool from "./pool.js";

try {
  const schema = await readFile(
    new URL("./schema.sql", import.meta.url),
    "utf8",
  );
  await pool.query(schema);
  console.log("Base de datos preparada: tablas users y tasks.");
} catch (error) {
  console.error("Error preparando PostgreSQL:", error.message);
  process.exitCode = 1;
} finally {
  await pool.end();
}
