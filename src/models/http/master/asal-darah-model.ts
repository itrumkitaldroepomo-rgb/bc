import { z } from 'zod';
import { paginationQueryValidator } from '../../common/pagination-model';

export const createAsalDarahModelValidator = z.object({
  nama: z.string().trim().min(3, 'Nama must be at least 3 characters long'),
  alamat_1: z.string().trim().min(1, 'Alamat 1 is required'),
  alamat_2: z.string().trim().optional(),
  kode_pos: z
    .string()
    .trim()
    .min(5, 'Kode Pos must be 5 characters long')
    .max(5, 'Kode Pos must be 5 characters long'),
  no_telp: z.string().trim().min(1, 'No Telp is required'),
  nama_sponsor: z
    .string()
    .trim()
    .min(3, 'Nama Sponsor must be at least 3 characters long')
    .optional(),
  no_telp_sponsor: z.string().trim().min(1, 'No Telp Sponsor is required').optional()
});

export const updateAsalDarahModelValidator = z.object({
  nama: z.string().trim().min(3, 'Nama must be at least 3 characters long').optional(),
  alamat_1: z.string().trim().min(1, 'Alamat 1 is required').optional(),
  alamat_2: z.string().trim().nullable().optional(),
  kode_pos: z
    .string()
    .trim()
    .min(5, 'Kode Pos must be 5 characters long')
    .max(5, 'Kode Pos must be 5 characters long')
    .optional(),
  no_telp: z.string().trim().min(1, 'No Telp is required').optional(),
  nama_sponsor: z
    .string()
    .trim()
    .min(3, 'Nama Sponsor must be at least 3 characters long')
    .optional(),
  no_telp_sponsor: z.string().trim().min(1, 'No Telp Sponsor is required').optional()
});

export type CreateAsalDarahModel = z.infer<typeof createAsalDarahModelValidator>;
export type UpdateAsalDarahModel = z.infer<typeof updateAsalDarahModelValidator>;
export type PaginationQuery = z.infer<typeof paginationQueryValidator>;
