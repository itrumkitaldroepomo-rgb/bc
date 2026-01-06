import db from '@/externals/db';
import {
  CreateJenisDarahModel,
  UpdateJenisDarahModel
} from '@/models/http/master/jenis-darah-model';

export const createJenisDarah = async (payload: CreateJenisDarahModel & { kode: string }) => {
  return await db.jenisDarah.create({ data: payload });
};

export const findJenisDarahByKode = async (kode: string) => {
  return await db.jenisDarah.findUnique({ where: { kode, deleted_at: null } });
};

export const isJenisDarahExists = async (criteria: { kode?: string; nama?: string }) => {
  return (
    (await db.jenisDarah.count({
      where: {
        OR: [{ kode: criteria.kode }, { nama: criteria.nama }],
        deleted_at: null
      }
    })) > 0
  );
};

export const findAllJenisDarah = async (page?: number, per_page?: number) => {
  if (page && per_page) {
    const [jenisDarah, total] = await Promise.all([
      db.jenisDarah.findMany({
        where: { deleted_at: null },
        skip: (page - 1) * per_page,
        take: per_page
      }),
      db.jenisDarah.count({ where: { deleted_at: null } })
    ]);
    return { jenisDarah, total };
  }

  const [jenisDarah, total] = await Promise.all([
    db.jenisDarah.findMany({ where: { deleted_at: null } }),
    db.jenisDarah.count({ where: { deleted_at: null } })
  ]);
  return { jenisDarah, total };
};

export const updateJenisDarah = async (kode: string, payload: UpdateJenisDarahModel) => {
  return await db.jenisDarah.update({
    where: { kode },
    data: payload
  });
};

export const deleteJenisDarah = async (kode: string) => {
  return await db.jenisDarah.update({
    where: { kode },
    data: { deleted_at: new Date() }
  });
};

export const findLastJenisDarah = async () => {
  return await db.jenisDarah.findFirst({
    orderBy: {
      kode: 'desc'
    }
  });
};
