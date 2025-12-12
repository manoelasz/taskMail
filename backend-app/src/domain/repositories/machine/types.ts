import * as prisma from "@prisma/client";
import { Prisma } from "@prisma/client";

export type Machine = prisma.Machine;

export interface MachinePlant extends Machine {
  plant: prisma.Plant;
}

export type Create = Omit<Prisma.MachineUncheckedCreateInput, "id">;

export type Filter = Prisma.MachineWhereInput;