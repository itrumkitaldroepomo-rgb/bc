import db from '@/externals/db';
import {
  CreateKelompokBiayaModel,
  UpdateKelompokBiayaModel
} from '@/models/http/master/kelompok-biaya-model';

export const createKelompokBiaya = async (payload: CreateKelompokBiayaModel & { kode: string }) => {
  return await db.kelompokBiaya.create({ data: payload });
};

export const findKelompokBiayaByKode = async (kode: string) => {
  return await db.kelompokBiaya.findUnique({ where: { kode, deleted_at: null } });
};

export const isKelompokBiayaExists = async (criteria: { kode?: string; nama?: string }) => {
  return (
    (await db.kelompokBiaya.count({
      where: {
        OR: [{ kode: criteria.kode }, { nama: criteria.nama }],
        deleted_at: null
      }
    })) > 0
  );
};

export const findAllKelompokBiaya = async (page?: number, per_page?: number) => {
  if (page && per_page) {
    const [kelompokBiaya, total] = await Promise.all([
      db.kelompokBiaya.findMany({
        where: { deleted_at: null },
        skip: (page - 1) * per_page,
        take: per_page
      }),
      db.kelompokBiaya.count({ where: { deleted_at: null } })
    ]);
    return { kelompokBiaya, total };
  }

  const [kelompokBiaya, total] = await Promise.all([
    db.kelompokBiaya.findMany({ where: { deleted_at: null } }),
    db.kelompokBiaya.count({ where: { deleted_at: null } })
  ]);
  return { kelompokBiaya, total };
};

export const updateKelompokBiaya = async (kode: string, payload: UpdateKelompokBiayaModel) => {
  return await db.kelompokBiaya.update({
    where: { kode },
    data: payload
  });
};

export const deleteKelompokBiaya = async (kode: string) => {
  return await db.kelompokBiaya.update({
    where: { kode },
    data: { deleted_at: new Date() }
  });
};

export const findLastKelompokBiaya = async () => {
  return await db.kelompokBiaya.findFirst({
    orderBy: {
      kode: 'desc'
    }
  });
};
