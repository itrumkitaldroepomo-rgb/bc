// src/services/Coa.service.ts
import { CoaDTO, CoaUpdateDTO } from '../../models/http/keuangan/coa-model';
import { CoaRepository } from '../../repositories/keuangan/coa-repository';

export const CoaService = {
  async createCoa(payload: CoaDTO) {
    // business rules example: ensure kd_coa not exists
    const existing = await CoaRepository.findById(payload.kd_coa);
    if (existing) {
      throw new Error('kd_coa already exists');
    }
    return CoaRepository.create(payload);
  },

  async getAll(includeDeleted = false) {
    return CoaRepository.findAll(includeDeleted);
  },

  async getById(kd_coa: string) {
    const rec = await CoaRepository.findById(kd_coa);
    if (!rec) throw new Error('Coa not found');
    return rec;
  },

  async updateCoa(kd_coa: string, payload: CoaUpdateDTO) {
    const existing = await CoaRepository.findById(kd_coa);
    if (!existing) throw new Error('Coa not found');
    return CoaRepository.update(kd_coa, payload);
  },

  async deleteCoaSoft(kd_coa: string) {
    const existing = await CoaRepository.findById(kd_coa);
    if (!existing) throw new Error('Coa not found');
    return CoaRepository.softDelete(kd_coa);
  },

  async deleteCoaHard(kd_coa: string) {
    const existing = await CoaRepository.findById(kd_coa);
    if (!existing) throw new Error('Coa not found');
    return CoaRepository.hardDelete(kd_coa);
  },

  async restoreCoa(kd_coa: string) {
    const existing = await CoaRepository.findById(kd_coa);
    if (!existing) throw new Error('Coa not found');
    return CoaRepository.restore(kd_coa);
  }
};
