import { z } from 'zod';
import { paginationQueryValidator } from '../../common/pagination-model';

export const createMobilUnitModelValidator = z.object({
  merk_mobil: z.string(),
  no_polisi: z.string(),
  tahun_produksi: z.number().int().positive().min(1900, 'Tahun produksi tidak valid'),
  tahun_beli: z.number().int().positive().min(1900, 'Tahun beli tidak valid')
});

export const updateMobilUnitModelValidator = z.object({
  merk_mobil: z.string().optional(),
  no_polisi: z.string().optional(),
  tahun_produksi: z.number().int().positive().min(1900, 'Tahun produksi tidak valid').optional(),
  tahun_beli: z.number().int().positive().min(1900, 'Tahun beli tidak valid').optional()
});

export type CreateMobilUnitModel = z.infer<typeof createMobilUnitModelValidator>;
export type UpdateMobilUnitModel = z.infer<typeof updateMobilUnitModelValidator>;
export type PaginationQuery = z.infer<typeof paginationQueryValidator>;
