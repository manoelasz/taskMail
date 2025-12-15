import { Router } from "express";
import { TasksController } from "../controller";

const router = Router();

router.post("/", TasksController.create);

export default router;
