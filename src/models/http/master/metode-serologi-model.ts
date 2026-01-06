import { z } from 'zod';
import { paginationQueryValidator } from '../../common/pagination-model';

export const createMetodeSerologiModelValidator = z.object({
  nama: z.string().trim().min(3, 'Nama harus memiliki minimal 3 karakter')
});

export const updateMetodeSerologiModelValidator = z.object({
  nama: z.string().trim().min(3, 'Nama harus memiliki minimal 3 karakter')
});

export type CreateMetodeSerologiModel = z.infer<typeof createMetodeSerologiModelValidator>;
export type UpdateMetodeSerologiModel = z.infer<typeof updateMetodeSerologiModelValidator>;
export type PaginationQuery = z.infer<typeof paginationQueryValidator>;
