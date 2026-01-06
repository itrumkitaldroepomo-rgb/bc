import { z } from 'zod';
import { paginationQueryValidator } from '../../common/pagination-model';

export const createDiagnosaModelValidator = z.object({
  nama: z.string().trim().min(3, 'Nama harus memiliki minimal 3 karakter')
});

export const updateDiagnosaModelValidator = z.object({
  nama: z.string().trim().min(3, 'Nama harus memiliki minimal 3 karakter')
});

export type CreateDiagnosaModel = z.infer<typeof createDiagnosaModelValidator>;
export type UpdateDiagnosaModel = z.infer<typeof updateDiagnosaModelValidator>;
export type PaginationQuery = z.infer<typeof paginationQueryValidator>;
