import * as taskModel from "../models/taskModel.js";
import { createTaskSchema, updateTaskSchema } from "../schemas/taskSchema.js";

function parseId(value) {
  const id = Number(value);
  return Number.isInteger(id) && id > 0 && id <= 2147483647 ? id : null;
}

export async function getTasks(req, res) {
  const tasks = await taskModel.getTasks(req.user.id);
  return res.json(tasks);
}

export async function getTask(req, res) {
  const id = parseId(req.params.id);
  if (id === null) return res.status(400).json({ error: "ID no válido" });
  const task = await taskModel.getTaskById(id, req.user.id);
  if (!task) return res.status(404).json({ error: "Tarea no encontrada" });
  return res.json(task);
}

export async function createTask(req, res) {
  const result = createTaskSchema.safeParse(req.body);
  if (!result.success)
    return res.status(400).json({ error: result.error.issues[0].message });
  const task = await taskModel.createTask(req.user.id, result.data);
  return res.status(201).json(task);
}

export async function updateTask(req, res) {
  const id = parseId(req.params.id);
  if (id === null) return res.status(400).json({ error: "ID no válido" });
  const result = updateTaskSchema.safeParse(req.body);
  if (!result.success)
    return res.status(400).json({ error: result.error.issues[0].message });
  const task = await taskModel.updateTask(id, req.user.id, result.data);
  if (!task) return res.status(404).json({ error: "Tarea no encontrada" });
  return res.json(task);
}

export async function deleteTask(req, res) {
  const id = parseId(req.params.id);
  if (id === null) return res.status(400).json({ error: "ID no válido" });
  const deleted = await taskModel.deleteTask(id, req.user.id);
  if (!deleted) return res.status(404).json({ error: "Tarea no encontrada" });
  return res.status(204).end();
}
