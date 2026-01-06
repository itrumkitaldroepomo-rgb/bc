import { trialBalanceRepository } from "@/repositories/keuangan/trial-balance-repository";
import {
  CreateTrialBalanceModel,
  UpdateTrialBalanceModel,
} from "@/models/http/keuangan/trial-balance-model";

export const trialBalanceService = {
  async getAll() {
    return trialBalanceRepository.findAll();
  },

  async getByKode(kode: string) {
    const result = await trialBalanceRepository.findByKode(kode);
    if (!result)
      throw new Error(`TrialBalance dengan kode ${kode} tidak ditemukan`);
    return result;
  },

  async create(data: CreateTrialBalanceModel) {
    return trialBalanceRepository.create(data);
  },

  async update(kode: string, data: UpdateTrialBalanceModel) {
    return trialBalanceRepository.update(kode, data);
  },

  async delete(kode: string) {
    return trialBalanceRepository.delete(kode);
  },

  async initializeAll() {
    return trialBalanceRepository.initializeAll();
  },
};
