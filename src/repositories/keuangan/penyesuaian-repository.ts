import { PrismaClient } from "@prisma/client";
import { PenyesuaianCreateDTO, PenyesuaianUpdateDTO } from "@/models/http/keuangan/penyesuaian-model";

const prisma = new PrismaClient();

export const penyesuaianRepository = {
  async findAll() {
    return prisma.penyesuaian.findMany({
      where: { deleted_at: null },
      orderBy: { created_at: "desc" },
    });
  },

  async findByKode(kode: string) {
    return prisma.penyesuaian.findUnique({ where: { kode } });
  },

  async create(data: PenyesuaianCreateDTO) {
    return prisma.penyesuaian.create({
      data: {
        ...data,
        tgl: data.tgl ? new Date(data.tgl) : new Date(),
      },
    });
  },

  async update(kode: string, data: PenyesuaianUpdateDTO) {
    return prisma.penyesuaian.update({
      where: { kode },
      data: {
        ...data,
        updated_at: new Date(),
      },
    });
  },

  async softDelete(kode: string) {
    return prisma.penyesuaian.update({
      where: { kode },
      data: { deleted_at: new Date() },
    });
  },
};
