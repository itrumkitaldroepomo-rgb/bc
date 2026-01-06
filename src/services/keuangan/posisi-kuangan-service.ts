import {
  getAllPosisiKeuangan,
  getPosisiKeuanganByKode,
  createPosisiKeuangan,
  updatePosisiKeuangan,
  deletePosisiKeuangan
} from '@/repositories/keuangan/posisi-keuangan-repository';

export const PosisiKeuanganService = {
  async list(start?: Date, end?: Date) {
    return await getAllPosisiKeuangan(start, end);
  },

  async detail(kode: string) {
    if (!kode) throw new Error('Kode wajib diisi');
    const data = await getPosisiKeuanganByKode(kode);
    if (!data) throw new Error(`Data posisi keuangan dengan kode '${kode}' tidak ditemukan`);
    return data;
  },

  async add(payload: any) {
    if (!payload || Object.keys(payload).length === 0)
      throw new Error('Payload tidak boleh kosong');
    return await createPosisiKeuangan(payload);
  },

  async edit(kode: string, payload: any) {
    if (!kode) throw new Error('Kode wajib diisi untuk update');
    if (!payload || Object.keys(payload).length === 0)
      throw new Error('Payload update tidak boleh kosong');
    return await updatePosisiKeuangan(kode, payload);
  },

  async remove(kode: string) {
    if (!kode) throw new Error('Kode wajib diisi untuk delete');
    return await deletePosisiKeuangan(kode);
  }
};
