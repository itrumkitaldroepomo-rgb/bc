import { RekananRepository } from '../../repositories/keuangan/rekanan-repository';
import { Rekanan } from '../../models/http/keuangan/rekanan-model';

export class RekananService {
  private repository = new RekananRepository();

  async getAll(): Promise<Rekanan[]> {
    return this.repository.findAll();
  }

  async getById(kode: string): Promise<Rekanan | null> {
    return this.repository.findById(kode);
  }

  async create(data: Rekanan): Promise<Rekanan> {
    return this.repository.create(data);
  }

  async update(kode: string, data: Partial<Rekanan>): Promise<Rekanan> {
    return this.repository.update(kode, data);
  }

  async delete(kode: string): Promise<Rekanan> {
    return this.repository.delete(kode);
  }
}
