import  db  from '@/externals/db'; // pastikan prisma sudah dikonfigurasi
import { Prisma } from '@prisma/client';

import { LoginModel } from "../models/http/auth-model";

export const UserRepository = {
  findByKode: async (kode: string) => {
    return db.petugas.findUnique({ where: { kode } });
  },

  createUser: async (data: LoginModel) => {
    return db.petugas.create({ data: data as Prisma.PetugasCreateInput });
  },

  findById: async (kode: string) => {
    return db.petugas.findUnique({ where: { kode } });
  },
};
