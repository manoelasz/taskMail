import MachineEntity from "@entities/machine";
import UserRepository from "@repositories/user";
import { User } from "@repositories/user/types";

export default class UserEntity {
  public static from(user: User) {
    return new UserEntity(user);
  }

  public id: number;
  public name: string;


  constructor(user: User) {
    const { id, name } = user;

    this.id = id;
    this.name = name;
  }

  public notify(machineId: MachineEntity["id"]) {
    return UserRepository.notify(this.id, machineId);
  }
}