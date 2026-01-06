import db from '@/externals/db';
import { CreatePekerjaanModel, UpdatePekerjaanModel } from '@/models/http/master/pekerjaan-model';

export const createPekerjaan = async (payload: CreatePekerjaanModel & { kode: string }) => {
  return await db.pekerjaan.create({ data: payload });
};

export const findPekerjaanByKode = async (kode: string) => {
  return await db.pekerjaan.findUnique({ where: { kode, deleted_at: null } });
};

export const isPekerjaanExists = async (criteria: { kode?: string; nama?: string }) => {
  return (
    (await db.pekerjaan.count({
      where: {
        OR: [{ kode: criteria.kode }, { nama: criteria.nama }],
        deleted_at: null
      }
    })) > 0
  );
};

export const findAllPekerjaan = async (page?: number, per_page?: number) => {
  if (page && per_page) {
    const [pekerjaan, total] = await Promise.all([
      db.pekerjaan.findMany({
        where: { deleted_at: null },
        skip: (page - 1) * per_page,
        take: per_page
      }),
      db.pekerjaan.count({ where: { deleted_at: null } })
    ]);
    return { pekerjaan, total };
  }

  const [pekerjaan, total] = await Promise.all([
    db.pekerjaan.findMany({ where: { deleted_at: null } }),
    db.pekerjaan.count({ where: { deleted_at: null } })
  ]);
  return { pekerjaan, total };
};

export const updatePekerjaan = async (kode: string, payload: UpdatePekerjaanModel) => {
  return await db.pekerjaan.update({
    where: { kode },
    data: payload
  });
};

export const deletePekerjaan = async (kode: string) => {
  return await db.pekerjaan.update({
    where: { kode },
    data: { deleted_at: new Date() }
  });
};

export const findLastPekerjaan = async () => {
  return await db.pekerjaan.findFirst({
    orderBy: {
      kode: 'desc'
    }
  });
};
