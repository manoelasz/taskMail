import prisma from "@database/postgresql";
import MachineEntity from "@entities/machine";
import UserEntity from "@entities/user";

export default class UserRepository {
  static async get() {
    const users = await prisma.user.findMany();

    return users.map(UserEntity.from);
  }

  static async notify(id: UserEntity["id"], machineId: MachineEntity["id"]) {
    const user = await prisma.user.update({
      where: { id },
      data: {
        UserNotified: {
          upsert: {
            where: {
              userId_machineId: {
                userId: id,
                machineId,
              },
              notified: false,
            },
            update: {notified: true,},
            create: {
              notified: true,
              machineId,
            },
          },
        },
      },
    });

    return new UserEntity(user);
  }
}