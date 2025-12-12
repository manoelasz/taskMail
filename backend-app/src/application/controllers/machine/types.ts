import { ZodToExpress } from "@base/@types/express";

import * as schemas from "@schemas/machine";

export type MachineRequest = ZodToExpress<typeof schemas["default"]>;

export type Get = ZodToExpress<typeof schemas["get"]>;
export type Create = ZodToExpress<typeof schemas["create"]>;