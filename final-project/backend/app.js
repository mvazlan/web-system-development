import express from "express";
import cors from "cors";
import authRoutes from "./routes/authRoutes.js";
import taskRoutes from "./routes/taskRoutes.js";
import { requireAuth } from "./middlewares/authMiddleware.js";
import { requestLogger } from "./middlewares/requestLogger.js";
import {
  unknownEndpoint,
  errorHandler,
} from "./middlewares/errorMiddleware.js";

const app = express();

app.use(cors({ origin: process.env.CLIENT_URL || "http://localhost:5173" }));
app.use(express.json());
app.use(requestLogger);

app.use("/api", authRoutes);
app.use("/api/tasks", requireAuth, taskRoutes);
app.use(unknownEndpoint);
app.use(errorHandler);

export default app;
