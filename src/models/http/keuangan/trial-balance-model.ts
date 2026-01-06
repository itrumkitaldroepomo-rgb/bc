// src/models/http/trial-balance-model.ts

export interface CreateTrialBalanceModel {
  kode: string;
  saDebet?: number;
  saKredit?: number;
  debet?: number;
  kredit?: number;
  laba_Debet?: number;
  laba_Kredit?: number;
  neraca_Debet?: number;
  neraca_Kredit?: number;

  // Tambahan field opsional untuk koneksi otomatis ke COA
  nama_akun?: string;
  kategori1?: string;
  kategori2?: string;
  pos_saldo?: string;
  pos_laporan?: string;
  coaId?: string;
  transaksi_coa?: string;  
}

export interface UpdateTrialBalanceModel extends Partial<CreateTrialBalanceModel> {}
