import { z } from 'zod';
import { paginationQueryValidator } from '../../common/pagination-model';

export const createKelasTujuanDarahModelValidator = z.object({
  nama: z.string().trim().min(3, 'Nama harus memiliki minimal 3 karakter')
});

export const updateKelasTujuanDarahModelValidator = z.object({
  nama: z.string().trim().min(3, 'Nama harus memiliki minimal 3 karakter')
});

export type CreateKelasTujuanDarahModel = z.infer<typeof createKelasTujuanDarahModelValidator>;
export type UpdateKelasTujuanDarahModel = z.infer<typeof updateKelasTujuanDarahModelValidator>;
export type PaginationQuery = z.infer<typeof paginationQueryValidator>;
