import { z } from 'zod';
import { paginationQueryValidator } from '../../common/pagination-model';

export const createKelompokRumahSakitModelValidator = z.object({
  nama: z.string().trim().min(3, 'Nama harus memiliki minimal 3 karakter')
});

export const updateKelompokRumahSakitModelValidator = z.object({
  nama: z.string().trim().min(3, 'Nama harus memiliki minimal 3 karakter')
});

export type CreateKelompokRumahSakitModel = z.infer<typeof createKelompokRumahSakitModelValidator>;
export type UpdateKelompokRumahSakitModel = z.infer<typeof updateKelompokRumahSakitModelValidator>;
export type PaginationQuery = z.infer<typeof paginationQueryValidator>;
