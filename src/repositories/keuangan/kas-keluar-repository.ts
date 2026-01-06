// src/repositories/kas-keluar-repository.ts
import db from '@/externals/db';
import type { KasKeluarCreateDTO, KasKeluarUpdateDTO } from '@/models/http/keuangan/kas-keluar-model';

export class KasKeluarRepository {
  async getAll() {
    return db.kasKeluar.findMany({
      orderBy: { tgl: 'asc' }, // urutkan kalau perlu
    });
  }

  async getById(kode: string) {
    return db.kasKeluar.findUnique({ where: { kode } });
  }

  async create(data: KasKeluarCreateDTO) {
    return db.kasKeluar.create({ data });
  }

  async update(kode: string, data: KasKeluarUpdateDTO) {
    return db.kasKeluar.update({
      where: { kode },
      data,
    });
  }

  async delete(kode: string) {
    return db.kasKeluar.delete({ where: { kode } });
  }
}
