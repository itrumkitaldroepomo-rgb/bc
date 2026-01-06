import db from '@/externals/db';
import {
  CreateMetodeSerologiModel,
  UpdateMetodeSerologiModel
} from '@/models/http/master/metode-serologi-model';

export const createMetodeSerologi = async (
  payload: CreateMetodeSerologiModel & { kode: string }
) => {
  return await db.metodeSerologi.create({ data: payload });
};

export const findMetodeSerologiByKode = async (kode: string) => {
  return await db.metodeSerologi.findUnique({ where: { kode, deleted_at: null } });
};

export const isMetodeSerologiExists = async (criteria: { kode?: string; nama?: string }) => {
  return (
    (await db.metodeSerologi.count({
      where: {
        OR: [{ kode: criteria.kode }, { nama: criteria.nama }],
        deleted_at: null
      }
    })) > 0
  );
};

export const findAllMetodeSerologi = async (page?: number, per_page?: number) => {
  if (page && per_page) {
    const [metodeSerologi, total] = await Promise.all([
      db.metodeSerologi.findMany({
        where: { deleted_at: null },
        skip: (page - 1) * per_page,
        take: per_page
      }),
      db.metodeSerologi.count({ where: { deleted_at: null } })
    ]);
    return { metodeSerologi, total };
  }

  const [metodeSerologi, total] = await Promise.all([
    db.metodeSerologi.findMany({ where: { deleted_at: null } }),
    db.metodeSerologi.count({ where: { deleted_at: null } })
  ]);
  return { metodeSerologi, total };
};

export const updateMetodeSerologi = async (kode: string, payload: UpdateMetodeSerologiModel) => {
  return await db.metodeSerologi.update({
    where: { kode },
    data: payload
  });
};

export const deleteMetodeSerologi = async (kode: string) => {
  return await db.metodeSerologi.update({
    where: { kode },
    data: { deleted_at: new Date() }
  });
};

export const findLastMetodeSerologi = async () => {
  return await db.metodeSerologi.findFirst({
    orderBy: {
      kode: 'desc'
    }
  });
};
