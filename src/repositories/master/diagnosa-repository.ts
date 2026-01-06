import db from '@/externals/db';
import { CreateDiagnosaModel, UpdateDiagnosaModel } from '@/models/http/master/diagnosa-model';

export const createDiagnosa = async (payload: CreateDiagnosaModel & { kode: string }) => {
  return await db.diagnosa.create({ data: payload });
};

export const findDiagnosaByKode = async (kode: string) => {
  return await db.diagnosa.findUnique({ where: { kode, deleted_at: null } });
};

export const isDiagnosaExists = async (criteria: { kode?: string; nama?: string }) => {
  return (
    (await db.diagnosa.count({
      where: {
        OR: [{ kode: criteria.kode }, { nama: criteria.nama }],
        deleted_at: null
      }
    })) > 0
  );
};

export const findAllDiagnosa = async (page?: number, per_page?: number) => {
  if (page && per_page) {
    const [diagnosa, total] = await Promise.all([
      db.diagnosa.findMany({
        where: { deleted_at: null },
        skip: (page - 1) * per_page,
        take: per_page
      }),
      db.diagnosa.count({ where: { deleted_at: null } })
    ]);
    return { diagnosa, total };
  }

  const [diagnosa, total] = await Promise.all([
    db.diagnosa.findMany({ where: { deleted_at: null } }),
    db.diagnosa.count({ where: { deleted_at: null } })
  ]);
  return { diagnosa, total };
};

export const updateDiagnosa = async (kode: string, payload: UpdateDiagnosaModel) => {
  return await db.diagnosa.update({
    where: { kode },
    data: payload
  });
};

export const deleteDiagnosa = async (kode: string) => {
  return await db.diagnosa.update({
    where: { kode },
    data: { deleted_at: new Date() }
  });
};

export const findLastDiagnosa = async () => {
  return await db.diagnosa.findFirst({
    orderBy: {
      kode: 'desc'
    }
  });
};
