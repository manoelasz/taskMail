
import PlantRepository from "@repositories/plant";

import { Filter } from "@repositories/plant/types";

export default class PlantUseCase {
  static async get(filter?: Filter) {
    const plants = await PlantRepository.get(filter);

    return plants;
  }
}