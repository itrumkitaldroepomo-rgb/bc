import { z } from 'zod';
import { paginationQueryValidator } from '../../common/pagination-model';
import { jenisBankDarahEnum } from '../../common/enum-model';

export const createServiceCostModelValidator = z.object({
  jenis: jenisBankDarahEnum,
  biaya: z.number().positive('Biaya harus berupa angka positif'),
  kode_jenis_biaya: z.string(),
  kode_kelompok_biaya: z.string()
});

export const updateServiceCostModelValidator = z.object({
  jenis: jenisBankDarahEnum.optional(),
  biaya: z.number().positive('Biaya harus berupa angka positif').optional(),
  kode_jenis_biaya: z.string().optional(),
  kode_kelompok_biaya: z.string().optional()
});

export type CreateServiceCostModel = z.infer<typeof createServiceCostModelValidator>;
export type UpdateServiceCostModel = z.infer<typeof updateServiceCostModelValidator>;
export type PaginationQuery = z.infer<typeof paginationQueryValidator>;
