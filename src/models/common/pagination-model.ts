import { z } from 'zod';

export const paginationQueryValidator = z.object({
  page: z.coerce.number().int().positive().optional(),
  per_page: z.coerce.number().int().positive().optional()
});
