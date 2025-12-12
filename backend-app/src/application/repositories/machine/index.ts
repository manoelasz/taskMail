import prisma from "@database/postgresql";

import { Get, Create } from "./types";

export const get = async (_args: Get.Args) => {
  const machines = await prisma.machine.findMany();

  return machines;
}

export const create = async (data: Create.Args) => {
  const created = await prisma.machine.create({ data });

  return created;
}
