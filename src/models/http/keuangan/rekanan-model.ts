export interface Rekanan {
  kode: string;
  nama_rekanan: string;
  kategori: string;
  tlp: string;
  email: string;
  alamat: string;
  created_at?: Date;
  updated_at?: Date;
  deleted_at?: Date | null;
}
