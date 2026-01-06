export interface CreatePasien {
  no_rkm_medis: string;
  nm_pasien: string;
  no_ktp: string;
  noAntrian: string;

  jk: string;
  tmp_lahir: string;
  tgl_lahir: Date;
  tgl_daftar?: Date; // wajib
  alamat: string;

  // Semua field wajib lainnya
  nm_ibu?: string;
  gol_darah?: string;
  pekerjaan?: string;
  stts_nikah?: string;
  agama?: string;
  no_tlp?: string;
  umur?: string;
  pnd?: string;
  keluarga?: string;
  namakeluarga?: string;
  kd_pj?: string;
  no_peserta?: string;
  kd_kel?: string;
  kd_kec?: string;
  kd_kab?: string;
  pekerjaanpj?: string;
  alamatpj?: string;
  kelurahanpj?: string;
  kecamatanpj?: string;
  kabupatenpj?: string;
  perusahaan_pasien?: string;
  suku_bangsa?: string;
  bahasa_pasien?: string;
  cacat_fisik?: string;
  email?: string;
  nip?: string;
  kd_prop?: string;
  propinsipj?: string;

  created_at?: Date;
  updated_at?: Date;
}



export interface CreateRegPeriksa {
  no_reg: string;
  no_rawat: string;
  tgl_registrasi: Date;
  jam_reg: Date;
  kd_dokter: string;
  kd_poli: string;
  p_jawab: string;
  almt_pj: string;
  hubunganpj: string;
  biaya_reg: string;
  stts: string;
  stts_daftar: string;
  status_lanjut: string;
  kd_pj: string;
  umurdaftar: string;
  sttsumur: string;
  status_bayar: string;
  status_poli: string;
}

export interface CreatePendaftaranMCU {
  kode?: string; // akan auto-generate uuid
  nama: string;
  nik: string;
  jenisKelamin: string;
  tempatLahir: string;
  tanggalLahir: Date;
  alamat: string;
  anakAnggota: boolean;
  paketMCU: string;
  keteranganMCU: string;
  biaya: number;
  tanggalPeriksa: Date;
}
