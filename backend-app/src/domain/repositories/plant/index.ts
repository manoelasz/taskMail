import prisma from "@database/postgresql";
import PlantEntity from "@entities/plant";
import { Filter } from "./types";

export default class PlantRepository {
  static async get(filter?: Filter) {
    const plants = await prisma.plant.findMany({
      where: {
        excluded: false,
        ...filter,
      },
    });

    return plants.map(PlantEntity.from);
  }
}