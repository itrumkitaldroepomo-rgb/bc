import { z } from 'zod';
import { paginationQueryValidator } from '../../common/pagination-model';

export const createKelompokBarangModelValidator = z.object({
  nama: z.string().trim().min(3, 'Nama harus memiliki minimal 3 karakter')
});

export const updateKelompokBarangModelValidator = z.object({
  nama: z.string().trim().min(3, 'Nama harus memiliki minimal 3 karakter')
});

export type CreateKelompokBarangModel = z.infer<typeof createKelompokBarangModelValidator>;
export type UpdateKelompokBarangModel = z.infer<typeof updateKelompokBarangModelValidator>;
export type PaginationQuery = z.infer<typeof paginationQueryValidator>;
