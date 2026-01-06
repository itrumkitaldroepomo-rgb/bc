import { z } from 'zod';
import { paginationQueryValidator } from '../../common/pagination-model';

export const createReagenSerologiModelValidator = z.object({
  nama: z.string().trim().min(3, 'Nama harus memiliki minimal 3 karakter')
});

export const updateReagenSerologiModelValidator = z.object({
  nama: z.string().trim().min(3, 'Nama harus memiliki minimal 3 karakter')
});

export type CreateReagenSerologiModel = z.infer<typeof createReagenSerologiModelValidator>;
export type UpdateReagenSerologiModel = z.infer<typeof updateReagenSerologiModelValidator>;
export type PaginationQuery = z.infer<typeof paginationQueryValidator>;
