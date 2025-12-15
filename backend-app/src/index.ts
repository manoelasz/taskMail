import express from "express";
import dotenv from "dotenv";
import tasksRoutes from "./routes";

dotenv.config({ path: "backend-app/.env" });

const app = express();
app.use(express.json());

app.use("/tasks", tasksRoutes);

const PORT = Number(process.env.PORT) || 3000;

app.listen(PORT, () => {
  console.log(`🚀 Servidor rodando na porta ${PORT}`);
});
