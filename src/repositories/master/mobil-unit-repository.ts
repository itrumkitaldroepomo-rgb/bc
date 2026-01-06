import db from '@/externals/db';
import { CreateMobilUnitModel, UpdateMobilUnitModel } from '@/models/http/master/mobil-unit-model';

export const createMobilUnit = async (payload: CreateMobilUnitModel & { kode: string }) => {
  return await db.mobilUnit.create({ data: payload });
};

export const findMobilUnitByKode = async (kode: string) => {
  return await db.mobilUnit.findUnique({ where: { kode, deleted_at: null } });
};

export const isMobilUnitExists = async (criteria: { kode?: string; no_polisi?: string }) => {
  return (
    (await db.mobilUnit.count({
      where: {
        OR: [{ kode: criteria.kode }, { no_polisi: criteria.no_polisi }],
        deleted_at: null
      }
    })) > 0
  );
};

export const findAllMobilUnit = async (page?: number, per_page?: number) => {
  if (page && per_page) {
    const [mobilUnit, total] = await Promise.all([
      db.mobilUnit.findMany({
        where: { deleted_at: null },
        skip: (page - 1) * per_page,
        take: per_page
      }),
      db.mobilUnit.count({ where: { deleted_at: null } })
    ]);
    return { mobilUnit, total };
  }

  const [mobilUnit, total] = await Promise.all([
    db.mobilUnit.findMany({ where: { deleted_at: null } }),
    db.mobilUnit.count({ where: { deleted_at: null } })
  ]);
  return { mobilUnit, total };
};

export const updateMobilUnit = async (kode: string, payload: UpdateMobilUnitModel) => {
  return await db.mobilUnit.update({
    where: { kode },
    data: payload
  });
};

export const deleteMobilUnit = async (kode: string) => {
  return await db.mobilUnit.update({
    where: { kode },
    data: { deleted_at: new Date() }
  });
};

export const findLastMobilUnit = async () => {
  return await db.mobilUnit.findFirst({
    orderBy: {
      kode: 'desc'
    }
  });
};
