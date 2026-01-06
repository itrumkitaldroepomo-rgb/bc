import { PrismaClient } from "@prisma/client";
import { Rekanan } from "../../models/http/keuangan/rekanan-model";

const prisma = new PrismaClient();

export class RekananRepository {
  async findAll(): Promise<Rekanan[]> {
    return prisma.rekanan.findMany({
      where: { deleted_at: null },
    });
  }

  async findById(kode: string): Promise<Rekanan | null> {
    return prisma.rekanan.findUnique({
      where: { kode },
    });
  }

  async create(data: Rekanan): Promise<Rekanan> {
    return prisma.rekanan.create({ data });
  }

  async update(kode: string, data: Partial<Rekanan>): Promise<Rekanan> {
    return prisma.rekanan.update({
      where: { kode },
      data,
    });
  }

  async delete(kode: string): Promise<Rekanan> {
    return prisma.rekanan.update({
      where: { kode },
      data: {
        deleted_at: new Date(),
      },
    });
  }
}
