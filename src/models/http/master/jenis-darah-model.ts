import { z } from 'zod';
import { paginationQueryValidator } from '../../common/pagination-model';

export const createJenisDarahModelValidator = z.object({
  nama: z.string().trim().min(3, 'Nama harus memiliki minimal 3 karakter'),
  nama_pendek: z.string(),
  umur_darah: z.number().int().positive()
});

export const updateJenisDarahModelValidator = z.object({
  nama: z.string().trim().min(3, 'Nama harus memiliki minimal 3 karakter').optional(),
  nama_pendek: z.string().optional(),
  umur_darah: z.number().int().positive().optional()
});

export type CreateJenisDarahModel = z.infer<typeof createJenisDarahModelValidator>;
export type UpdateJenisDarahModel = z.infer<typeof updateJenisDarahModelValidator>;
export type PaginationQuery = z.infer<typeof paginationQueryValidator>;
