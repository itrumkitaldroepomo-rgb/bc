import { z } from 'zod';
import { paginationQueryValidator } from '../../common/pagination-model';

export const createBagianPetugasModelValidator = z.object({
  nama: z.string().trim().min(3, 'Nama harus memiliki minimal 3 karakter')
});

export const updateBagianPetugasModelValidator = z.object({
  nama: z.string().trim().min(3, 'Nama harus memiliki minimal 3 karakter')
});

export type CreateBagianPetugasModel = z.infer<typeof createBagianPetugasModelValidator>;
export type UpdateBagianPetugasModel = z.infer<typeof updateBagianPetugasModelValidator>;
export type PaginationQuery = z.infer<typeof paginationQueryValidator>;
