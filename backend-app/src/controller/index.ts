import { Request, Response } from "express";
import { ZohoTasksService } from "../services";
import { CreateTaskDTO } from "./schemas";

export class TasksController {

  static async create(req: Request, res: Response) {
    try {
      const payload: CreateTaskDTO = req.body;

      if (!payload.title) {
        return res.status(400).json({
          message: "Campo 'title' é obrigatório",
        });
      }

      const result = await ZohoTasksService.createTask(payload);
      return res.status(201).json(result);
    } catch (error: any) {
      return res.status(error.response?.status || 500).json({
        message: "Erro ao criar tarefa no Zoho Mail",
        zohoError: error.response?.data,
      });
    }
  }

}
