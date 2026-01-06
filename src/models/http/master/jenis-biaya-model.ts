import { z } from 'zod';
import { paginationQueryValidator } from '../../common/pagination-model';

export const createJenisBiayaModelValidator = z.object({
  nama: z.string().trim().min(3, 'Nama harus memiliki minimal 3 karakter')
});

export const updateJenisBiayaModelValidator = z.object({
  nama: z.string().trim().min(3, 'Nama harus memiliki minimal 3 karakter')
});

export type CreateJenisBiayaModel = z.infer<typeof createJenisBiayaModelValidator>;
export type UpdateJenisBiayaModel = z.infer<typeof updateJenisBiayaModelValidator>;
export type PaginationQuery = z.infer<typeof paginationQueryValidator>;
