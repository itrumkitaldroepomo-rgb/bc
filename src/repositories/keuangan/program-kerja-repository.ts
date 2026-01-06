import db from '@/externals/db';

import { ProgramKerja } from "@prisma/client";

export const programKerjaRepository = {
 async create(data: ProgramKerja) {
  const now = new Date();
  await db.programKerja.create({
        data: {
          kode: data.kode,
          nama_program: data.nama_program,
          keterangan: data.keterangan,
          petugas: data.picId ? { connect: { kode: data.picId } } : undefined,
          created_at: now,
          updated_at: now,
          deleted_at: null
        }
     });
  },

  async findAll(): Promise<ProgramKerja[]> {
    return db.programKerja.findMany({
      where: { deleted_at: null },
      include: { petugas: true }
    });
  },

  async findById(kode: string): Promise<ProgramKerja | null> {
    return db.programKerja.findFirst({
      where: { kode, deleted_at: null },
      include: { petugas: true }
    });
  },

  async update(kode: string, data: Partial<{ nama_program: string; keterangan: string }>): Promise<ProgramKerja> {
    return db.programKerja.update({
      where: { kode },
      data
    });
  },

  async softDelete(kode: string): Promise<ProgramKerja> {
    return db.programKerja.update({
      where: { kode },
      data: { deleted_at: new Date() }
    });
  }
};
