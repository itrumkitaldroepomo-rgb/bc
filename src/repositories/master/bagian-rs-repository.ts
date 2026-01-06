import db from '@/externals/db';
import {
  CreateBagianRumahSakitModel,
  UpdateBagianRumahSakitModel
} from '@/models/http/master/bagian-rs-model';

export const createBagianRumahSakit = async (
  payload: CreateBagianRumahSakitModel & { kode: string }
) => {
  return await db.bagianRumahSakit.create({ data: payload });
};

export const findBagianRumahSakitByKode = async (kode: string) => {
  return await db.bagianRumahSakit.findUnique({ where: { kode, deleted_at: null } });
};

export const isBagianRumahSakitExists = async (criteria: { kode?: string; nama?: string }) => {
  return (
    (await db.bagianRumahSakit.count({
      where: {
        OR: [{ kode: criteria.kode }, { nama: criteria.nama }],
        deleted_at: null
      }
    })) > 0
  );
};

export const findAllBagianRumahSakit = async (page?: number, per_page?: number) => {
  if (page && per_page) {
    const [bagianRumahSakit, total] = await Promise.all([
      db.bagianRumahSakit.findMany({
        where: { deleted_at: null },
        skip: (page - 1) * per_page,
        take: per_page
      }),
      db.bagianRumahSakit.count({ where: { deleted_at: null } })
    ]);
    return { bagianRumahSakit, total };
  }

  const [bagianRumahSakit, total] = await Promise.all([
    db.bagianRumahSakit.findMany({ where: { deleted_at: null } }),
    db.bagianRumahSakit.count({ where: { deleted_at: null } })
  ]);
  return { bagianRumahSakit, total };
};

export const updateBagianRumahSakit = async (
  kode: string,
  payload: UpdateBagianRumahSakitModel
) => {
  return await db.bagianRumahSakit.update({
    where: { kode },
    data: payload
  });
};

export const deleteBagianRumahSakit = async (kode: string) => {
  return await db.bagianRumahSakit.update({
    where: { kode },
    data: { deleted_at: new Date() }
  });
};

export const findLastBagianRumahSakit = async () => {
  return await db.bagianRumahSakit.findFirst({
    orderBy: {
      kode: 'desc'
    }
  });
};
