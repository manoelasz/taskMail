import { z } from "zod";

const unique = z.object({ params: z.object({ machineId: z.coerce.number(), }), });

export default unique;

export const get = z.object({});

export const create = z.object({
  body: z.object({
    name: z.string().trim().min(2).max(50),
    plantId: z.coerce.number().int().positive(),
  }),
});