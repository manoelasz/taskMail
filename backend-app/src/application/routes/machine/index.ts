import validator from "@middlewares/validator";
import { Router } from "express";

import * as schemas from "@schemas/machine";

import * as Controller from "@controllers/machine";

const MachineRouter = Router({ mergeParams: true })
  .get("/", validator(schemas.get), Controller.get)
  .post("/", validator(schemas.create), Controller.create)
