import { z } from 'zod';
import { paginationQueryValidator } from '../../common/pagination-model';

export const createPekerjaanModelValidator = z.object({
  nama: z.string().trim().min(3, 'Nama harus memiliki minimal 3 karakter')
});

export const updatePekerjaanModelValidator = z.object({
  nama: z.string().trim().min(3, 'Nama harus memiliki minimal 3 karakter')
});

export type CreatePekerjaanModel = z.infer<typeof createPekerjaanModelValidator>;
export type UpdatePekerjaanModel = z.infer<typeof updatePekerjaanModelValidator>;
export type PaginationQuery = z.infer<typeof paginationQueryValidator>;
