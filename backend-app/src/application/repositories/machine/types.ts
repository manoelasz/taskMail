import { Prisma } from "@prisma/client";

export namespace Get {
  export type Args = {};
}

export namespace Create {
  export type Args = Prisma.MachineUncheckedCreateInput;
}
