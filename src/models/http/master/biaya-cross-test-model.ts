import { z } from 'zod';

export const updateBiayaCrossTestModelValidator = z.object({
  harga: z.number().optional()
});

export type UpdateBiayaCrossTestModel = z.infer<typeof updateBiayaCrossTestModelValidator>;
