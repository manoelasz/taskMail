import MachineEntity from "@entities/machine";
import UserRepository from "@repositories/user";

export default class UserUseCase {
  static get() {
    return UserRepository.get();
  }

  static async notifyAll(machineId: MachineEntity["id"]) {
    const users = await UserUseCase.get();

    const promises = users.map((user) => user.notify(machineId));

    return Promise.all(promises);
  }
}