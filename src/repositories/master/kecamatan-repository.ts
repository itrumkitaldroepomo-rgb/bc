import db from '@/externals/db';
import { CreateKecamatanModel, UpdateKecamatanModel } from '@/models/http/master/kecamatan-model';

export const createKecamatan = async (payload: CreateKecamatanModel & { kode: string }) => {
  return await db.kecamatan.create({ data: payload });
};

export const findKecamatanByKode = async (kode: string) => {
  return await db.kecamatan.findUnique({
    where: { kode, deleted_at: null },
    select: {
      kode: true,
      nama: true,
      wilayah: {
        select: {
          kode: true,
          nama: true
        }
      },
      created_at: true,
      updated_at: true,
      deleted_at: true
    }
  });
};

export const isKecamatanExists = async (criteria: { kode?: string; nama?: string }) => {
  return (
    (await db.kecamatan.count({
      where: {
        OR: [{ kode: criteria.kode }, { nama: criteria.nama }],
        deleted_at: null
      }
    })) > 0
  );
};

export const findAllKecamatan = async (page?: number, per_page?: number) => {
  if (page && per_page) {
    const [kecamatan, total] = await Promise.all([
      db.kecamatan.findMany({
        where: { deleted_at: null },
        skip: (page - 1) * per_page,
        take: per_page
      }),
      db.kecamatan.count({ where: { deleted_at: null } })
    ]);
    return { kecamatan, total };
  }

  const [kecamatan, total] = await Promise.all([
    db.kecamatan.findMany({ where: { deleted_at: null } }),
    db.kecamatan.count({ where: { deleted_at: null } })
  ]);
  return { kecamatan, total };
};

export const updateKecamatan = async (kode: string, payload: UpdateKecamatanModel) => {
  return await db.kecamatan.update({
    where: { kode },
    data: payload
  });
};

export const deleteKecamatan = async (kode: string) => {
  return await db.kecamatan.update({
    where: { kode },
    data: { deleted_at: new Date() }
  });
};

export const findLastKecamatan = async () => {
  return await db.kecamatan.findFirst({
    orderBy: {
      kode: 'desc'
    }
  });
};
