
export type SaldoAwal = 'SaldoAwal' | 'Lainnya';

export interface Penyesuaian {
  kode: string;
  program_kerja: string;
  dokumen: string;
  ref_bayar: string;
  transaksi_coa: string;
  nominal_debit: string;
  nominal_kredit: string;
  keterangan: string;
  jenis_saldo: SaldoAwal;
  tgl?: Date | string | null;
  kode_program?: string | null;
  nama_akun?: string | null;
  created_at?: Date;
  updated_at?: Date;
  deleted_at?: Date | null;
}

export type PenyesuaianCreateDTO = Omit<Penyesuaian, 'created_at' | 'updated_at' | 'deleted_at'>;
export type PenyesuaianUpdateDTO = Partial<PenyesuaianCreateDTO>;
