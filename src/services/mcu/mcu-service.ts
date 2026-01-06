import { PendaftaranMCURepository } from "@/repositories/mcu/mcu-repository";
import { CreatePasien, CreateRegPeriksa, CreatePendaftaranMCU } from "@/models/http/mcu/mcu-model";

export class PendaftaranMCUService {
  constructor(private repo = new PendaftaranMCURepository()) {}

  // ================= REGISTER MCU =================
  registerMCU(
    pasienData: CreatePasien,
    regData: CreateRegPeriksa,
    mcuData: CreatePendaftaranMCU
  ) {
    return this.repo.createFullRegistration(pasienData, regData, mcuData);
  }

  // ================= GET ALL =================
  getAllMCU() {
    return this.repo.findAllMCU();
  }

  // ================= GET BY KODE =================
  getMCUByKode(kode: string) {
    return this.repo.findMCUByKode(kode);
  }

  // ================= UPDATE =================
  updateMCU(kode: string, data: Partial<CreatePendaftaranMCU>) {
    return this.repo.updateMCU(kode, data);
  }

  // ================= DELETE =================
  deleteMCU(kode: string) {
    return this.repo.deleteMCU(kode);
  }
}
