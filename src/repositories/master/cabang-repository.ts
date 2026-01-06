import db from '@/externals/db';
import { CreateCabangModel, UpdateCabangModel } from '@/models/http/master/cabang-model';

export const createCabang = async (payload: CreateCabangModel & { kode: string }) => {
  return await db.cabang.create({ data: payload });
};

export const findCabangByKode = async (kode: string) => {
  return await db.cabang.findUnique({ where: { kode, deleted_at: null } });
};

export const isCabangExists = async (criteria: { kode?: string; nama?: string }) => {
  return (
    (await db.cabang.count({
      where: {
        OR: [{ kode: criteria.kode }, { nama: criteria.nama }],
        deleted_at: null
      }
    })) > 0
  );
};

export const findAllCabang = async (page: number, per_page: number) => {
  const [cabang, total] = await Promise.all([
    db.cabang.findMany({
      where: { deleted_at: null },
      skip: (page - 1) * per_page,
      take: per_page
    }),
    db.cabang.count({ where: { deleted_at: null } })
  ]);
  return { cabang, total };
};

export const updateCabang = async (kode: string, payload: UpdateCabangModel) => {
  return await db.cabang.update({
    where: { kode },
    data: payload
  });
};

export const deleteCabang = async (kode: string) => {
  return await db.cabang.update({
    where: { kode },
    data: { deleted_at: new Date() }
  });
};

export const findLastCabang = async () => {
  return await db.cabang.findFirst({
    orderBy: {
      kode: 'desc'
    }
  });
};
