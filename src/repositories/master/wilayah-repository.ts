import db from '@/externals/db';
import { CreateWilayahModel, UpdateWilayahModel } from '@/models/http/master/wilayah-model';

export const createWilayah = async (payload: CreateWilayahModel & { kode: string }) => {
  return await db.wilayah.create({ data: payload });
};

export const findWilayahByKode = async (kode: string) => {
  return await db.wilayah.findUnique({ where: { kode, deleted_at: null } });
};

export const isWilayahExists = async (criteria: { kode?: string; nama?: string }) => {
  return (
    (await db.wilayah.count({
      where: {
        OR: [{ kode: criteria.kode }, { nama: criteria.nama }],
        deleted_at: null
      }
    })) > 0
  );
};

export const findAllWilayah = async (page?: number, per_page?: number) => {
  if (page && per_page) {
    const [wilayah, total] = await Promise.all([
      db.wilayah.findMany({
        where: { deleted_at: null },
        skip: (page - 1) * per_page,
        take: per_page
      }),
      db.wilayah.count({ where: { deleted_at: null } })
    ]);
    return { wilayah, total };
  }

  const [wilayah, total] = await Promise.all([
    db.wilayah.findMany({ where: { deleted_at: null } }),
    db.wilayah.count({ where: { deleted_at: null } })
  ]);
  return { wilayah, total };
};

export const updateWilayah = async (kode: string, payload: UpdateWilayahModel) => {
  return await db.wilayah.update({
    where: { kode },
    data: payload
  });
};

export const deleteWilayah = async (kode: string) => {
  return await db.wilayah.update({
    where: { kode },
    data: { deleted_at: new Date() }
  });
};

export const findLastWilayah = async () => {
  return await db.wilayah.findFirst({
    orderBy: {
      kode: 'desc'
    }
  });
};
