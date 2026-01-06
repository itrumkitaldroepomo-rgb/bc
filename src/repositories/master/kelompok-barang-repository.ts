import db from '@/externals/db';
import {
  CreateKelompokBarangModel,
  UpdateKelompokBarangModel
} from '@/models/http/master/kelompok-barang-model';

export const createKelompokBarang = async (
  payload: CreateKelompokBarangModel & { kode: string }
) => {
  return await db.kelompokBarang.create({ data: payload });
};

export const findKelompokBarangByKode = async (kode: string) => {
  return await db.kelompokBarang.findUnique({ where: { kode, deleted_at: null } });
};

export const isKelompokBarangExists = async (criteria: { kode?: string; nama?: string }) => {
  return (
    (await db.kelompokBarang.count({
      where: {
        OR: [{ kode: criteria.kode }, { nama: criteria.nama }],
        deleted_at: null
      }
    })) > 0
  );
};

export const findAllKelompokBarang = async (page?: number, per_page?: number) => {
  if (page && per_page) {
    const [kelompokBarang, total] = await Promise.all([
      db.kelompokBarang.findMany({
        where: { deleted_at: null },
        skip: (page - 1) * per_page,
        take: per_page
      }),
      db.kelompokBarang.count({ where: { deleted_at: null } })
    ]);
    return { kelompokBarang, total };
  }

  const [kelompokBarang, total] = await Promise.all([
    db.kelompokBarang.findMany({ where: { deleted_at: null } }),
    db.kelompokBarang.count({ where: { deleted_at: null } })
  ]);
  return { kelompokBarang, total };
};

export const updateKelompokBarang = async (kode: string, payload: UpdateKelompokBarangModel) => {
  return await db.kelompokBarang.update({
    where: { kode },
    data: payload
  });
};

export const deleteKelompokBarang = async (kode: string) => {
  return await db.kelompokBarang.update({
    where: { kode },
    data: { deleted_at: new Date() }
  });
};

export const findLastKelompokBarang = async () => {
  return await db.kelompokBarang.findFirst({
    orderBy: {
      kode: 'desc'
    }
  });
};
