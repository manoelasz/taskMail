import { NextFunction, Response } from "express";

import { Create, Get } from "./types";

import * as Service from "@services/machine";

export const get = async (_req: Get, res: Response, next: NextFunction) => {
  try {
    const machines = await Service.get({});

    res.json(machines);
  } catch (error) {
    next(error);
  }
}

export const create = async (req: Create, res: Response, next: NextFunction) => {
  try {
    const {
      body: { _, ...data },
    } = req;

    const machine = await Service.create(data);

    res.json(machine);
  } catch (error) {
    next(error);
  }
}
