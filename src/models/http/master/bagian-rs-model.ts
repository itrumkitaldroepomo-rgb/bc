import { z } from 'zod';
import { paginationQueryValidator } from '../../common/pagination-model';

export const createBagianRumahSakitModelValidator = z.object({
  nama: z.string().trim().min(3, 'Nama harus memiliki minimal 3 karakter')
});

export const updateBagianRumahSakitModelValidator = z.object({
  nama: z.string().trim().min(3, 'Nama harus memiliki minimal 3 karakter')
});

export type CreateBagianRumahSakitModel = z.infer<typeof createBagianRumahSakitModelValidator>;
export type UpdateBagianRumahSakitModel = z.infer<typeof updateBagianRumahSakitModelValidator>;
export type PaginationQuery = z.infer<typeof paginationQueryValidator>;
