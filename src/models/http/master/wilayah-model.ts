import { z } from 'zod';
import { paginationQueryValidator } from '../../common/pagination-model';

export const createWilayahModelValidator = z.object({
  nama: z.string().trim().min(3, 'Nama harus memiliki minimal 3 karakter')
});

export const updateWilayahModelValidator = z.object({
  nama: z.string().trim().min(3, 'Nama harus memiliki minimal 3 karakter')
});

export type CreateWilayahModel = z.infer<typeof createWilayahModelValidator>;
export type UpdateWilayahModel = z.infer<typeof updateWilayahModelValidator>;
export type PaginationQuery = z.infer<typeof paginationQueryValidator>;
