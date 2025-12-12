import { TimezoneEnum } from "@prisma/client";
import { Plant } from "@repositories/plant/types";

export default class PlantEntity {
  public static from(plant: Plant) {
    return new PlantEntity(plant);
  }

  public id: number;
  public name: string;
  public timezone: TimezoneEnum;

  constructor(plant: Plant) {
    const { id, name, timezone } = plant;

    this.id = id;
    this.name = name;
    this.timezone = timezone;
  }

  public get offset() {
    const offsets = {"UTC": 0,};

    return offsets[this.timezone];
  }
}