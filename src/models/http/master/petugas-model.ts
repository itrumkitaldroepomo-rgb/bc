import { z } from 'zod';
import { paginationQueryValidator } from '../../common/pagination-model';

export const createPetugasModelValidator = z.object({
  nama: z.string().trim().min(3),
  password: z.string().min(8),
  alamat_1: z.string(),
  alamat_2: z.string().optional(),
  kode_pos: z.string().length(5),
  no_telp: z.string(),
  kode_jabatan: z.string(),
  kode_bagian: z.string(),
  tanda_tangan: z
    .any()
    .refine((file) => file && file.mimetype.startsWith('image/'), 'File must be an image')
});

export const updatePetugasModelValidator = z.object({
  nama: z.string().trim().min(3).optional(),
  password: z.string().min(8).optional(),
  alamat_1: z.string().optional(),
  alamat_2: z.string().optional().nullable(),
  kode_pos: z.string().length(5).optional(),
  no_telp: z.string().optional(),
  kode_jabatan: z.string().optional(),
  kode_bagian: z.string().optional()
});

export const updateHakAksesPetugasModelValidator = z.object({
  hak_akses: z.array(z.string())
});

export type CreatePetugasModel = z.infer<typeof createPetugasModelValidator>;
export type UpdatePetugasModel = z.infer<typeof updatePetugasModelValidator>;
export type UpdateHakAksesPetugasModel = z.infer<typeof updateHakAksesPetugasModelValidator>;
export type PaginationQuery = z.infer<typeof paginationQueryValidator>;
