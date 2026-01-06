import { z } from 'zod';
import {
  agamaEnum,
  golonganDarahEnum,
  jenisKelaminEnum,
  rhesusEnum
} from '../../common/enum-model';
import { paginationQueryValidator } from '../../common/pagination-model';

export const createPasienPolisitemiModelValidator = z.object({
  nama: z.string().trim().min(3),
  alamat: z.string(),
  kode_pos: z.string().length(5),
  tanggal_lahir: z.coerce.date(),
  jenis_kelamin: jenisKelaminEnum,
  agama: agamaEnum,
  no_telp: z.string(),
  no_ktp: z
    .string()
    .length(16, 'NIK harus memiliki 16 karakter')
    .regex(/^\d+$/, 'NIK hanya boleh angka'),
  golongan_darah: golonganDarahEnum,
  rhesus: rhesusEnum
});

export const updatePasienPolisitemiModelValidator = z.object({
  nama: z.string().trim().min(3).optional(),
  alamat: z.string().optional(),
  kode_pos: z.string().length(5).optional(),
  tanggal_lahir: z.coerce.date().optional(),
  jenis_kelamin: jenisKelaminEnum.optional(),
  agama: agamaEnum.optional(),
  no_telp: z.string().optional(),
  no_ktp: z
    .string()
    .length(16, 'NIK harus memiliki 16 karakter')
    .regex(/^\d+$/, 'NIK hanya boleh angka')
    .optional(),
  golongan_darah: golonganDarahEnum.optional(),
  rhesus: rhesusEnum.optional()
});

export type CreatePasienPolisitemiModel = z.infer<typeof createPasienPolisitemiModelValidator>;
export type UpdatePasienPolisitemiModel = z.infer<typeof updatePasienPolisitemiModelValidator>;
export type PaginationQuery = z.infer<typeof paginationQueryValidator>;
