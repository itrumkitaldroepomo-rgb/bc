import db from '@/externals/db';
import { CreateJabatanModel, UpdateJabatanModel } from '@/models/http/master/jabatan-model';

export const createJabatan = async (payload: CreateJabatanModel & { kode: string }) => {
  return await db.jabatan.create({ data: payload });
};

export const findJabatanByKode = async (kode: string) => {
  return await db.jabatan.findUnique({ where: { kode, deleted_at: null } });
};

export const isJabatanExists = async (criteria: { kode?: string; nama?: string }) => {
  return (
    (await db.jabatan.count({
      where: {
        OR: [{ kode: criteria.kode }, { nama: criteria.nama }],
        deleted_at: null
      }
    })) > 0
  );
};

export const findAllJabatan = async (page?: number, per_page?: number) => {
  if (page && per_page) {
    const [jabatan, total] = await Promise.all([
      db.jabatan.findMany({
        where: { deleted_at: null },
        skip: (page - 1) * per_page,
        take: per_page
      }),
      db.jabatan.count({ where: { deleted_at: null } })
    ]);
    return { jabatan, total };
  }

  const [jabatan, total] = await Promise.all([
    db.jabatan.findMany({ where: { deleted_at: null } }),
    db.jabatan.count({ where: { deleted_at: null } })
  ]);
  return { jabatan, total };
};

export const updateJabatan = async (kode: string, payload: UpdateJabatanModel) => {
  return await db.jabatan.update({
    where: { kode },
    data: payload
  });
};

export const deleteJabatan = async (kode: string) => {
  return await db.jabatan.update({
    where: { kode },
    data: { deleted_at: new Date() }
  });
};

export const findLastJabatan = async () => {
  return await db.jabatan.findFirst({
    orderBy: {
      kode: 'desc'
    }
  });
};
