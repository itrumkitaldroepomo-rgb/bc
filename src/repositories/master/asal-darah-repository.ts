import db from '@/externals/db';
import { CreateAsalDarahModel, UpdateAsalDarahModel } from '@/models/http/master/asal-darah-model';

export const createAsalDarah = async (payload: CreateAsalDarahModel & { kode: string }) => {
  return await db.asalDarah.create({ data: payload });
};

export const findAsalDarahByKode = async (kode: string) => {
  return await db.asalDarah.findUnique({ where: { kode, deleted_at: null } });
};

export const isAsalDarahExists = async (criteria: { kode?: string; nama?: string }) => {
  return (
    (await db.asalDarah.count({
      where: {
        OR: [{ kode: criteria.kode }, { nama: criteria.nama }],
        deleted_at: null
      }
    })) > 0
  );
};

export const findAllAsalDarah = async (page: number, per_page: number) => {
  const [asaldarah, total] = await Promise.all([
    db.asalDarah.findMany({
      where: { deleted_at: null },
      skip: (page - 1) * per_page,
      take: per_page
    }),
    db.asalDarah.count({ where: { deleted_at: null } })
  ]);
  return { asaldarah, total };
};

export const updateAsalDarah = async (kode: string, payload: UpdateAsalDarahModel) => {
  return await db.asalDarah.update({
    where: { kode },
    data: payload
  });
};

export const deleteAsalDarah = async (kode: string) => {
  return await db.asalDarah.update({
    where: { kode },
    data: { deleted_at: new Date() }
  });
};

export const findLastAsalDarah = async () => {
  return await db.asalDarah.findFirst({
    orderBy: {
      kode: 'desc'
    }
  });
};
