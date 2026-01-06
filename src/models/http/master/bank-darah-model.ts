import { z } from 'zod';
import { paginationQueryValidator } from '../../common/pagination-model';
import { jenisBankDarahEnum } from '../../common/enum-model';

export const createBankDarahModelValidator = z.object({
  nama: z.string().trim().min(3, 'Nama harus memiliki minimal 3 karakter'),
  alamat: z.string(),
  jenis: jenisBankDarahEnum
});

export const updateBankDarahModelValidator = z.object({
  nama: z.string().trim().min(3, 'Nama harus memiliki minimal 3 karakter').optional(),
  alamat: z.string().optional(),
  jenis: jenisBankDarahEnum.optional()
});

export const getAllQueryValidator = z.object({
  jenis: jenisBankDarahEnum.optional()
});

export type CreateBankDarahModel = z.infer<typeof createBankDarahModelValidator>;
export type UpdateBankDarahModel = z.infer<typeof updateBankDarahModelValidator>;

export const getAllBankDarahValidator = getAllQueryValidator.merge(paginationQueryValidator);
export type GetAllBankDarahQuery = z.infer<typeof getAllBankDarahValidator>;
