import db from '@/externals/db';
import {
  CreateKewarganegaraanModel,
  UpdateKewarganegaraanModel
} from '@/models/http/master/kewarganegaraan-model';

export const createKewarganegaraan = async (
  payload: CreateKewarganegaraanModel & { kode: string }
) => {
  return await db.kewarganegaraan.create({ data: payload });
};

export const findKewarganegaraanByKode = async (kode: string) => {
  return await db.kewarganegaraan.findUnique({ where: { kode, deleted_at: null } });
};

export const isKewarganegaraanExists = async (criteria: { kode?: string; nama?: string }) => {
  return (
    (await db.kewarganegaraan.count({
      where: {
        OR: [{ kode: criteria.kode }, { nama: criteria.nama }],
        deleted_at: null
      }
    })) > 0
  );
};

export const findAllKewarganegaraan = async (page?: number, per_page?: number) => {
  if (page && per_page) {
    const [kewarganegaraan, total] = await Promise.all([
      db.kewarganegaraan.findMany({
        where: { deleted_at: null },
        skip: (page - 1) * per_page,
        take: per_page
      }),
      db.kewarganegaraan.count({ where: { deleted_at: null } })
    ]);
    return { kewarganegaraan, total };
  }

  const [kewarganegaraan, total] = await Promise.all([
    db.kewarganegaraan.findMany({ where: { deleted_at: null } }),
    db.kewarganegaraan.count({ where: { deleted_at: null } })
  ]);
  return { kewarganegaraan, total };
};

export const updateKewarganegaraan = async (kode: string, payload: UpdateKewarganegaraanModel) => {
  return await db.kewarganegaraan.update({
    where: { kode },
    data: payload
  });
};

export const deleteKewarganegaraan = async (kode: string) => {
  return await db.kewarganegaraan.update({
    where: { kode },
    data: { deleted_at: new Date() }
  });
};

export const findLastKewarganegaraan = async () => {
  return await db.kewarganegaraan.findFirst({
    orderBy: {
      kode: 'desc'
    }
  });
};
