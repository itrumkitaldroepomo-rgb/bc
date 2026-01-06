import db from '@/externals/db';
import {
  CreateJenisBiayaModel,
  UpdateJenisBiayaModel
} from '@/models/http/master/jenis-biaya-model';

export const createJenisBiaya = async (payload: CreateJenisBiayaModel & { kode: string }) => {
  return await db.jenisBiaya.create({ data: payload });
};

export const findJenisBiayaByKode = async (kode: string) => {
  return await db.jenisBiaya.findUnique({ where: { kode, deleted_at: null } });
};

export const isJenisBiayaExists = async (criteria: { kode?: string; nama?: string }) => {
  return (
    (await db.jenisBiaya.count({
      where: {
        OR: [{ kode: criteria.kode }, { nama: criteria.nama }],
        deleted_at: null
      }
    })) > 0
  );
};

export const findAllJenisBiaya = async (page?: number, per_page?: number) => {
  if (page && per_page) {
    const [jenisBiaya, total] = await Promise.all([
      db.jenisBiaya.findMany({
        where: { deleted_at: null },
        skip: (page - 1) * per_page,
        take: per_page
      }),
      db.jenisBiaya.count({ where: { deleted_at: null } })
    ]);
    return { jenisBiaya, total };
  }

  const [jenisBiaya, total] = await Promise.all([
    db.jenisBiaya.findMany({ where: { deleted_at: null } }),
    db.jenisBiaya.count({ where: { deleted_at: null } })
  ]);
  return { jenisBiaya, total };
};

export const updateJenisBiaya = async (kode: string, payload: UpdateJenisBiayaModel) => {
  return await db.jenisBiaya.update({
    where: { kode },
    data: payload
  });
};

export const deleteJenisBiaya = async (kode: string) => {
  return await db.jenisBiaya.update({
    where: { kode },
    data: { deleted_at: new Date() }
  });
};

export const findLastJenisBiaya = async () => {
  return await db.jenisBiaya.findFirst({
    orderBy: {
      kode: 'desc'
    }
  });
};
