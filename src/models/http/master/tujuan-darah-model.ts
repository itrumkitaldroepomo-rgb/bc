import { z } from 'zod';
import { paginationQueryValidator } from '../../common/pagination-model';

export const createTujuanDarahModelValidator = z.object({
  nama: z.string().trim().min(3, 'Nama harus memiliki minimal 3 karakter'),
  kode_kelompok: z.string()
});

export const updateTujuanDarahModelValidator = z.object({
  nama: z.string().trim().min(3, 'Nama harus memiliki minimal 3 karakter'),
  kode_kelompok: z.string().optional()
});

export type CreateTujuanDarahModel = z.infer<typeof createTujuanDarahModelValidator>;
export type UpdateTujuanDarahModel = z.infer<typeof updateTujuanDarahModelValidator>;
export type PaginationQuery = z.infer<typeof paginationQueryValidator>;
