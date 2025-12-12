import prisma from "@database/postgresql";
import { Prisma } from "@prisma/client";

import MachineEntity, { MachinePlantEntity } from "@entities/machine";
import PlantEntity from "@entities/plant";

import { Create, Filter } from "./types";

export default class MachineRepository {
  static async create(data: Create) {
    const { plantId, ...machine } = data;

    const created = await prisma.machine.create({
      data: {
        ...machine,
        plant: {connect: {id: plantId,},},
      },
    });

    return new MachineEntity(created);
  }

  static async get(plantId: PlantEntity["id"], filter?: Filter) {
    const machines = await prisma.machine.findMany({
      where: {
        excluded: false,
        plantId,
        ...filter,
      },
    });

    return machines.map(MachineEntity.from);
  }

  static async getWithPlant(plantId: PlantEntity["id"], filter?: Filter) {
    const machines = await prisma.machine.findMany({
      include: {plant: true,},
      where: {
        excluded: false,
        plantId,
        ...filter,
      },
    });

    return machines.map(MachinePlantEntity.from);
  }

  static async findFirst(filter: Filter) {
    const machine = await prisma.machine.findFirst({
      where: {
        excluded: false,
        ...filter,
      },
    });

    return machine ? new MachineEntity(machine) : null;
  }

  static async findUnique(filter: Prisma.MachineWhereUniqueInput) {
    const machine = await prisma.machine.findUnique({
      where: {
        excluded: false,
        ...filter,
      },
    });

    return machine ? new MachineEntity(machine) : null;
  }
}