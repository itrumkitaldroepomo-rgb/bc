import { z } from 'zod';
import { paginationQueryValidator } from '../../common/pagination-model';

export const createKelompokBiayaModelValidator = z.object({
  nama: z.string().trim().min(3, 'Nama harus memiliki minimal 3 karakter')
});

export const updateKelompokBiayaModelValidator = z.object({
  nama: z.string().trim().min(3, 'Nama harus memiliki minimal 3 karakter')
});

export type CreateKelompokBiayaModel = z.infer<typeof createKelompokBiayaModelValidator>;
export type UpdateKelompokBiayaModel = z.infer<typeof updateKelompokBiayaModelValidator>;
export type PaginationQuery = z.infer<typeof paginationQueryValidator>;
