import * as Repository from "@repositories/machine";

import { Get, Create } from "./types";

export const get = async (args: Get.Args): Promise<Get.Result> => {
  const machines = await Repository.get(args);

  return machines;
}

export const create = async (args: Create.Args): Promise<Create.Result> => {
  const created = await Repository.create(args);

  return created;
}
