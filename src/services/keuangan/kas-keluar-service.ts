// src/services/kas-keluar-service.ts
import { KasKeluarRepository } from '@/repositories/keuangan/kas-keluar-repository';
import { KasKeluarCreateDTO, KasKeluarUpdateDTO } from '@/models/http/keuangan/kas-keluar-model';
import { v4 as uuidv4 } from 'uuid';

export class KasKeluarService {
  private repository = new KasKeluarRepository();

  async getAll() {
    return this.repository.getAll();
  }

  async getById(kode: string) {
    const result = await this.repository.getById(kode);
    if (!result) throw new Error('Kas Keluar not found');
    return result;
  }

  async create(data: KasKeluarCreateDTO) {
    // generate kode unik
    const kode = data.kode || `KK-${uuidv4()}`;

    if (!data.program_kerja) throw new Error('program_kerja is required');
    if (!data.nominal) throw new Error('nominal is required');

    return this.repository.create({ ...data, kode });
  }

  async update(kode: string, data: KasKeluarUpdateDTO) {
    await this.getById(kode); // pastikan ada dulu
    return this.repository.update(kode, data);
  }

  async delete(kode: string) {
    await this.getById(kode); // pastikan ada dulu
    return this.repository.delete(kode);
  }
}
