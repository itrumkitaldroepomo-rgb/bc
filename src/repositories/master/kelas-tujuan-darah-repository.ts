import db from '@/externals/db';
import {
  CreateKelasTujuanDarahModel,
  UpdateKelasTujuanDarahModel
} from '@/models/http/master/kelas-tujuan-darah-model';

export const createKelasTujuanDarah = async (
  payload: CreateKelasTujuanDarahModel & { kode: string }
) => {
  return await db.kelasTujuanDarah.create({ data: payload });
};

export const findKelasTujuanDarahByKode = async (kode: string) => {
  return await db.kelasTujuanDarah.findUnique({ where: { kode, deleted_at: null } });
};

export const isKelasTujuanDarahExists = async (criteria: { kode?: string; nama?: string }) => {
  return (
    (await db.kelasTujuanDarah.count({
      where: {
        OR: [{ kode: criteria.kode }, { nama: criteria.nama }],
        deleted_at: null
      }
    })) > 0
  );
};

export const findAllKelasTujuanDarah = async (page?: number, per_page?: number) => {
  if (page && per_page) {
    const [kelasTujuanDarah, total] = await Promise.all([
      db.kelasTujuanDarah.findMany({
        where: { deleted_at: null },
        skip: (page - 1) * per_page,
        take: per_page
      }),
      db.kelasTujuanDarah.count({ where: { deleted_at: null } })
    ]);
    return { kelasTujuanDarah, total };
  }

  const [kelasTujuanDarah, total] = await Promise.all([
    db.kelasTujuanDarah.findMany({ where: { deleted_at: null } }),
    db.kelasTujuanDarah.count({ where: { deleted_at: null } })
  ]);
  return { kelasTujuanDarah, total };
};

export const updateKelasTujuanDarah = async (
  kode: string,
  payload: UpdateKelasTujuanDarahModel
) => {
  return await db.kelasTujuanDarah.update({
    where: { kode },
    data: payload
  });
};

export const deleteKelasTujuanDarah = async (kode: string) => {
  return await db.kelasTujuanDarah.update({
    where: { kode },
    data: { deleted_at: new Date() }
  });
};

export const findLastKelasTujuanDarah = async () => {
  return await db.kelasTujuanDarah.findFirst({
    orderBy: {
      kode: 'desc'
    }
  });
};
