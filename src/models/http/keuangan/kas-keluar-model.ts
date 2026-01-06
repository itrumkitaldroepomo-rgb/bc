// src/validations/kasKeluar.schema.ts
import { z } from 'zod';

export const kasKeluarSchema  = z.object({
  kode: z.string().min(1, 'Kode wajib diisi'),
  program_kerja: z.string().min(1, 'Program kerja wajib diisi'),
  dokumen: z.string().min(1, 'Dokumen wajib diisi'),
  dibayar_ke: z.string().min(1, 'Dibayar ke wajib diisi'),
  ref_an: z.string().min(1, 'Ref An wajib diisi'),
  rekning_kas: z.string().min(1, 'Rek Kas wajib diisi'),
  transaksi: z.string().min(1, 'Transaksi wajib diisi'),
  nominal: z.string().min(1, 'Nominal wajib diisi'),
  keterangan: z.string().min(1, 'Keterangan wajib diisi'),
  tgl: z.string().datetime().optional(),

  kode_program: z.string().min(1, 'Kode program wajib diisi'),
  nama_akun: z.string().optional(),
});


export interface KasKeluar {
  kode: string;
  program_kerja: string;
  dokumen: string;
  dibayar_ke: string;
  ref_an: string;
  rekning_kas: string;
  transaksi: string;
  nominal: string;
  keterangan: string;
  tgl?: string | Date;

  kode_program: string;
  nama_akun?: string;

  created_at?: Date;
  updated_at?: Date;
  deleted_at?: Date | null;
}

export type KasKeluarCreateDTO = Omit<
  KasKeluar,
  'created_at' | 'updated_at' | 'deleted_at'
>;

export type KasKeluarUpdateDTO = Partial<KasKeluarCreateDTO>;
