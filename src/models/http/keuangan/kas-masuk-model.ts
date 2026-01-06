export interface KasMasukCreateDTO {
  kode: string;
  program_kerja: string;
  dokumen: string;
  ref_an: string;
  rekning_kas: string;
  transaksi: string;
  nominal: string;
  keterangan?: string;
  tgl?: string | Date;           // ✅ fix disini
  kode_program?: string;
  nama_akun?: string;
}

export interface KasMasukUpdateDTO extends Partial<KasMasukCreateDTO> {}
