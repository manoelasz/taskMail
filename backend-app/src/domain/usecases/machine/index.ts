import { Create, Filter } from "@repositories/machine/types";

import PlantEntity from "@entities/plant";
import MachineRepository from "@repositories/machine";

import UserUseCase from "@usecases/user";

export default class MachineUseCase {
  static async get(plantId: PlantEntity["id"], filter?: Filter) {
    const machines = await MachineRepository.get(plantId, filter);

    return machines;
  }

  static async create(data: Create) {
    const machine = await MachineRepository.create(data);

    if (machine.needAlert) await UserUseCase.notifyAll(machine.id);

    return machine;
  }
}