import db from '@/externals/db';
import {
  CreateTujuanDarahModel,
  UpdateTujuanDarahModel
} from '@/models/http/master/tujuan-darah-model';

export const createTujuanDarah = async (payload: CreateTujuanDarahModel & { kode: string }) => {
  return await db.tujuanDarah.create({ data: payload });
};

export const findTujuanDarahByKode = async (kode: string) => {
  return await db.tujuanDarah.findUnique({ where: { kode, deleted_at: null } });
};

export const isTujuanDarahExists = async (criteria: { kode?: string; nama?: string }) => {
  return (
    (await db.tujuanDarah.count({
      where: {
        OR: [{ kode: criteria.kode }, { nama: criteria.nama }],
        deleted_at: null
      }
    })) > 0
  );
};

export const findAllTujuanDarah = async (page?: number, per_page?: number) => {
  if (page && per_page) {
    const [tujuanDarah, total] = await Promise.all([
      db.tujuanDarah.findMany({
        where: { deleted_at: null },
        skip: (page - 1) * per_page,
        take: per_page
      }),
      db.tujuanDarah.count({ where: { deleted_at: null } })
    ]);
    return { tujuanDarah, total };
  }

  const [tujuanDarah, total] = await Promise.all([
    db.tujuanDarah.findMany({ where: { deleted_at: null } }),
    db.tujuanDarah.count({ where: { deleted_at: null } })
  ]);
  return { tujuanDarah, total };
};

export const updateTujuanDarah = async (kode: string, payload: UpdateTujuanDarahModel) => {
  return await db.tujuanDarah.update({
    where: { kode },
    data: payload
  });
};

export const deleteTujuanDarah = async (kode: string) => {
  return await db.tujuanDarah.update({
    where: { kode },
    data: { deleted_at: new Date() }
  });
};

export const findLastTujuanDarah = async () => {
  return await db.tujuanDarah.findFirst({
    orderBy: {
      kode: 'desc'
    }
  });
};
