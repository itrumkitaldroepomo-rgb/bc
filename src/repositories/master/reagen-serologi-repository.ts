import db from '@/externals/db';
import {
  CreateReagenSerologiModel,
  UpdateReagenSerologiModel
} from '@/models/http/master/reagen-serologi-model';

export const createReagenSerologi = async (
  payload: CreateReagenSerologiModel & { kode: string }
) => {
  return await db.reagenSerologi.create({ data: payload });
};

export const findReagenSerologiByKode = async (kode: string) => {
  return await db.reagenSerologi.findUnique({ where: { kode, deleted_at: null } });
};

export const isReagenSerologiExists = async (criteria: { kode?: string; nama?: string }) => {
  return (
    (await db.reagenSerologi.count({
      where: {
        OR: [{ kode: criteria.kode }, { nama: criteria.nama }],
        deleted_at: null
      }
    })) > 0
  );
};

export const findAllReagenSerologi = async (page?: number, per_page?: number) => {
  if (page && per_page) {
    const [reagenSerologi, total] = await Promise.all([
      db.reagenSerologi.findMany({
        where: { deleted_at: null },
        skip: (page - 1) * per_page,
        take: per_page
      }),
      db.reagenSerologi.count({ where: { deleted_at: null } })
    ]);
    return { reagenSerologi, total };
  }

  const [reagenSerologi, total] = await Promise.all([
    db.reagenSerologi.findMany({ where: { deleted_at: null } }),
    db.reagenSerologi.count({ where: { deleted_at: null } })
  ]);
  return { reagenSerologi, total };
};

export const updateReagenSerologi = async (kode: string, payload: UpdateReagenSerologiModel) => {
  return await db.reagenSerologi.update({
    where: { kode },
    data: payload
  });
};

export const deleteReagenSerologi = async (kode: string) => {
  return await db.reagenSerologi.update({
    where: { kode },
    data: { deleted_at: new Date() }
  });
};

export const findLastReagenSerologi = async () => {
  return await db.reagenSerologi.findFirst({
    orderBy: {
      kode: 'desc'
    }
  });
};
