import { programKerjaRepository } from "../../repositories/keuangan/program-kerja-repository";
import { ProgramKerjaDTO } from "../../models/http/keuangan/program-kerja-model";

export const programKerjaService = {
   async create(data: ProgramKerjaDTO) {
    const now = new Date();

    // Bentuk objek lengkap sesuai dengan tipe yang diharapkan repository
    const completeData = {
      kode: data.kode,
      nama_program: data.nama_program,
      keterangan: data.keterangan ?? "",
      picId: data.picId ?? null, 
      created_at: now,
      updated_at: now,
      deleted_at: null
    };

    await programKerjaRepository.create(completeData);
    return completeData;
  },

  async list() {
    return programKerjaRepository.findAll();
  },

  async get(kode_kerja: string) {
    return programKerjaRepository.findById(kode_kerja);
  },

  async update(kode_kerja: string, data: Partial<ProgramKerjaDTO>) {
    return programKerjaRepository.update(kode_kerja, data);
  },

  async remove(kode_kerja: string) {
    return programKerjaRepository.softDelete(kode_kerja);
  }
};
