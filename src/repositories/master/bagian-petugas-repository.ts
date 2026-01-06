import db from '@/externals/db';
import {
  CreateBagianPetugasModel,
  UpdateBagianPetugasModel
} from '@/models/http/master/bagian-petugas-model';

export const createBagianPetugas = async (payload: CreateBagianPetugasModel & { kode: string }) => {
  return await db.bagianPetugas.create({ data: payload });
};

export const findBagianPetugasByKode = async (kode: string) => {
  return await db.bagianPetugas.findUnique({ where: { kode, deleted_at: null } });
};

export const isBagianPetugasExists = async (criteria: { kode?: string; nama?: string }) => {
  return (
    (await db.bagianPetugas.count({
      where: {
        OR: [{ kode: criteria.kode }, { nama: criteria.nama }],
        deleted_at: null
      }
    })) > 0
  );
};

export const findAllBagianPetugas = async (page?: number, per_page?: number) => {
  if (page && per_page) {
    const [bagianPetugas, total] = await Promise.all([
      db.bagianPetugas.findMany({
        where: { deleted_at: null },
        skip: (page - 1) * per_page,
        take: per_page
      }),
      db.bagianPetugas.count({ where: { deleted_at: null } })
    ]);
    return { bagianPetugas, total };
  }

  const [bagianPetugas, total] = await Promise.all([
    db.bagianPetugas.findMany({ where: { deleted_at: null } }),
    db.bagianPetugas.count({ where: { deleted_at: null } })
  ]);
  return { bagianPetugas, total };
};

export const updateBagianPetugas = async (kode: string, payload: UpdateBagianPetugasModel) => {
  return await db.bagianPetugas.update({
    where: { kode },
    data: payload
  });
};

export const deleteBagianPetugas = async (kode: string) => {
  return await db.bagianPetugas.update({
    where: { kode },
    data: { deleted_at: new Date() }
  });
};

export const findLastBagianPetugas = async () => {
  return await db.bagianPetugas.findFirst({
    orderBy: {
      kode: 'desc'
    }
  });
};
