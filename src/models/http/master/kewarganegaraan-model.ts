import { z } from 'zod';
import { paginationQueryValidator } from '../../common/pagination-model';

export const createKewarganegaraanModelValidator = z.object({
  nama: z.string().trim().min(3, 'Nama harus memiliki minimal 3 karakter')
});

export const updateKewarganegaraanModelValidator = z.object({
  nama: z.string().trim().min(3, 'Nama harus memiliki minimal 3 karakter')
});

export type CreateKewarganegaraanModel = z.infer<typeof createKewarganegaraanModelValidator>;
export type UpdateKewarganegaraanModel = z.infer<typeof updateKewarganegaraanModelValidator>;
export type PaginationQuery = z.infer<typeof paginationQueryValidator>;
