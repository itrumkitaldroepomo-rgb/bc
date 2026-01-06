// src/repositories/coa.repository.ts

import db from '@/externals/db';
import { CoaDTO, CoaUpdateDTO } from "../../models/http/keuangan/coa-model";

const table = db.coa;

export const CoaRepository = {
  async create(data: CoaDTO) {
    return table.create({ data });
  },

  async findAll(includeDeleted = false) {
    const where = includeDeleted ? {} : { deleted_at: null };
    return table.findMany({ where });
  },

  async findById(kd_coa: string) {
    return table.findUnique({
      where: { kd_coa },
    });
  },

  async update(kd_coa: string, payload: CoaUpdateDTO) {
    return table.update({
      where: { kd_coa },
      data: payload,
    });
  },

  // Soft delete: set deleted_at
  async softDelete(kd_coa: string) {
    return table.update({
      where: { kd_coa },
      data: { deleted_at: new Date() },
    });
  },

  // Hard delete:
  async hardDelete(kd_coa: string) {
    return table.delete({
      where: { kd_coa },
    });
  },

  async restore(kd_coa: string) {
    return table.update({
      where: { kd_coa },
      data: { deleted_at: null },
    });
  },
};
