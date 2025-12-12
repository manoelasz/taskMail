import { Machine, MachinePlant } from "@repositories/machine/types";

import PlantEntity from "@entities/plant";

export default class MachineEntity {

  public static from(machine: Machine) {
    return new MachineEntity(machine);
  }

  public id: number;
  public name: string;
  public plantId: number;
  public needAlert: boolean;

  constructor(machine: Machine) {
    const { id, name, plantId, needAlert } = machine;

    this.id = id;
    this.name = name;
    this.plantId = plantId;
    this.needAlert = needAlert;
  }
}

export class MachinePlantEntity extends MachineEntity {
  public plant: PlantEntity;

  constructor(machinePlant: MachinePlant) {
    const { plant, ...machine } = machinePlant;

    super(machine);
    this.plant = new PlantEntity(plant);
  }
}
