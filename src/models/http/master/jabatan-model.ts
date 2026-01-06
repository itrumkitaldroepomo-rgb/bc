import { z } from 'zod';
import { paginationQueryValidator } from '../../common/pagination-model';

export const createJabatanModelValidator = z.object({
  nama: z.string().trim().min(3, 'Nama harus memiliki minimal 3 karakter')
});

export const updateJabatanModelValidator = z.object({
  nama: z.string().trim().min(3, 'Nama harus memiliki minimal 3 karakter')
});

export type CreateJabatanModel = z.infer<typeof createJabatanModelValidator>;
export type UpdateJabatanModel = z.infer<typeof updateJabatanModelValidator>;
export type PaginationQuery = z.infer<typeof paginationQueryValidator>;
