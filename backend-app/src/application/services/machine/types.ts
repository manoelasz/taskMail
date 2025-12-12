import { Machine, Prisma } from "@prisma/client";

export namespace Get {
  export type Args = {};

  export type Result = Machine[];
}

export namespace Create {
  export type Args = Prisma.MachineUncheckedCreateInput;

  export type Result = Machine;
}
