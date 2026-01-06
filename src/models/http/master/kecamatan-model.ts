import { z } from 'zod';
import { paginationQueryValidator } from '../../common/pagination-model';

export const createKecamatanModelValidator = z.object({
  nama: z.string().trim().min(3, 'Nama harus memiliki minimal 3 karakter'),
  kode_wilayah: z.string()
});

export const updateKecamatanModelValidator = z.object({
  nama: z.string().trim().min(3, 'Nama harus memiliki minimal 3 karakter').optional(),
  kode_wilayah: z.string().optional()
});

export type CreateKecamatanModel = z.infer<typeof createKecamatanModelValidator>;
export type UpdateKecamatanModel = z.infer<typeof updateKecamatanModelValidator>;
export type PaginationQuery = z.infer<typeof paginationQueryValidator>;
