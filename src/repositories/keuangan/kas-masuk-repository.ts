// repositories/kas-masuk-repository.ts

import { PrismaClient, Prisma } from "@prisma/client";
import { KasMasukCreateDTO, KasMasukUpdateDTO } from "@/models/http/keuangan/kas-masuk-model";

// ✅ type transaction Prisma
type PrismaTx = Prisma.TransactionClient | PrismaClient;

const prisma = new PrismaClient();

class KasMasukRepository {
  async getAll(db: PrismaTx = prisma) {
    return db.kasMasuk.findMany({
      orderBy: { tgl: "desc" },
    });
  }

  async getByKode(kode: string, db: PrismaTx = prisma) {
    return db.kasMasuk.findUnique({
      where: { kode },
    });
  }

  async create(data: KasMasukCreateDTO, db: PrismaTx) {
  const payload: any = {
    kode: data.kode,
    program_kerja: data.program_kerja,
    dokumen: data.dokumen,
    ref_an: data.ref_an,
    rekning_kas: data.rekning_kas,
    transaksi: data.transaksi,
    nominal: data.nominal,
    keterangan: data.keterangan,
    tgl: data.tgl ? new Date(data.tgl) : new Date(),
  };

  // ✅ hanya tambahkan field jika ada nilainya
  if (data.kode_program) payload.kode_program = data.kode_program;
  if (data.nama_akun) payload.nama_akun = data.nama_akun;

  return db.kasMasuk.create({
    data: payload,
  });
}

async update(kode: string, data: KasMasukUpdateDTO, db: PrismaTx) {
  const payload: any = {};

  if (data.program_kerja !== undefined) payload.program_kerja = data.program_kerja;
  if (data.dokumen !== undefined) payload.dokumen = data.dokumen;
  if (data.ref_an !== undefined) payload.ref_an = data.ref_an;
  if (data.rekning_kas !== undefined) payload.rekning_kas = data.rekning_kas;
  if (data.transaksi !== undefined) payload.transaksi = data.transaksi;
  if (data.nominal !== undefined) payload.nominal = data.nominal;
  if (data.keterangan !== undefined) payload.keterangan = data.keterangan;
  if (data.kode_program !== undefined) payload.kode_program = data.kode_program;
  if (data.nama_akun !== undefined) payload.nama_akun = data.nama_akun;

  if (data.tgl) payload.tgl = new Date(data.tgl);

  return db.kasMasuk.update({
    where: { kode },
    data: payload,
  });
}


  async delete(kode: string, db: PrismaTx) {
    return db.kasMasuk.delete({
      where: { kode },
    });
  }
}

export const kasMasukRepository = new KasMasukRepository();
