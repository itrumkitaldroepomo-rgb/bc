import { z } from "zod";

export const CreatePosisiKeuanganModel = z.object({
  kode: z.string(),
  no_dokumen: z.string(),
  program_kerja: z.string(),
  referensi: z.string(),
  coa_transaksi: z.string(),
  nominal_debit: z.string(),
  nominal_kredit: z.string(),
  keterangan: z.string(),
  saldo_awal: z.string(),
  dibayarkan_ke: z.string(),
  rekening_kas: z.string(),
  kode_transaksi: z.string(),
  nominal_rp: z.string(),
  lawan_transaksi: z.string(),
  terima_Dari: z.string(),
  bs: z.string(),
  pl: z.string(),
  inventory: z.string(),
  hutang: z.string(),
  piutang: z.string(),
  tgl: z.coerce.date(),
  kode_program: z.string(),
  nama_akun: z.string().optional(),
});

export const UpdatePosisiKeuanganModel = CreatePosisiKeuanganModel.partial();

export type CreatePosisiKeuanganModel = z.infer<typeof CreatePosisiKeuanganModel>;
export type UpdatePosisiKeuanganModel = z.infer<typeof UpdatePosisiKeuanganModel>;
