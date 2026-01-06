import db from '@/externals/db';
import {
  CreateKelompokRumahSakitModel,
  UpdateKelompokRumahSakitModel
} from '@/models/http/master/kelompok-rs-model';

export const createKelompokRumahSakit = async (
  payload: CreateKelompokRumahSakitModel & { kode: string }
) => {
  return await db.kelompokRumahSakit.create({ data: payload });
};

export const findKelompokRumahSakitByKode = async (kode: string) => {
  return await db.kelompokRumahSakit.findUnique({ where: { kode, deleted_at: null } });
};

export const isKelompokRumahSakitExists = async (criteria: { kode?: string; nama?: string }) => {
  return (
    (await db.kelompokRumahSakit.count({
      where: {
        OR: [{ kode: criteria.kode }, { nama: criteria.nama }],
        deleted_at: null
      }
    })) > 0
  );
};

export const findAllKelompokRumahSakit = async (page?: number, per_page?: number) => {
  if (page && per_page) {
    const [kelompokRumahSakit, total] = await Promise.all([
      db.kelompokRumahSakit.findMany({
        where: { deleted_at: null },
        skip: (page - 1) * per_page,
        take: per_page
      }),
      db.kelompokRumahSakit.count({ where: { deleted_at: null } })
    ]);
    return { kelompokRumahSakit, total };
  }

  const [kelompokRumahSakit, total] = await Promise.all([
    db.kelompokRumahSakit.findMany({ where: { deleted_at: null } }),
    db.kelompokRumahSakit.count({ where: { deleted_at: null } })
  ]);
  return { kelompokRumahSakit, total };
};

export const updateKelompokRumahSakit = async (
  kode: string,
  payload: UpdateKelompokRumahSakitModel
) => {
  return await db.kelompokRumahSakit.update({
    where: { kode },
    data: payload
  });
};

export const deleteKelompokRumahSakit = async (kode: string) => {
  return await db.kelompokRumahSakit.update({
    where: { kode },
    data: { deleted_at: new Date() }
  });
};

export const findLastKelompokRumahSakit = async () => {
  return await db.kelompokRumahSakit.findFirst({
    orderBy: {
      kode: 'desc'
    }
  });
};
