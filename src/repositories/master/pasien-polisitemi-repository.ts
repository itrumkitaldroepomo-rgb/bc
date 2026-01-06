import db from '@/externals/db';
import {
  CreatePasienPolisitemiModel,
  UpdatePasienPolisitemiModel
} from '@/models/http/master/pasien-polisitemi-model';

export const createPasienPolisitemi = async (
  payload: CreatePasienPolisitemiModel & { kode: string }
) => {
  return await db.pasienPolisitemi.create({ data: payload });
};

export const findPasienPolisitemiByKode = async (kode: string) => {
  return await db.pasienPolisitemi.findUnique({
    where: { kode, deleted_at: null },
    select: {
      kode: true,
      nama: true,
      alamat: true,
      kode_pos: true,
      no_telp: true,
      agama: true,
      jenis_kelamin: true,
      golongan_darah: true,
      rhesus: true,
      created_at: true,
      updated_at: true,
      deleted_at: true
    }
  });
};

export const isPasienPolisitemiExists = async (criteria: { kode?: string; nama?: string }) => {
  return (
    (await db.pasienPolisitemi.count({
      where: {
        OR: [{ kode: criteria.kode }, { nama: criteria.nama }],
        deleted_at: null
      }
    })) > 0
  );
};

export const findAllPasienPolisitemi = async (page: number, per_page: number) => {
  const [pasienPolisitemi, total] = await Promise.all([
    db.pasienPolisitemi.findMany({
      where: { deleted_at: null },
      skip: (page - 1) * per_page,
      take: per_page,
      select: {
        kode: true,
        nama: true,
        alamat: true,
        kode_pos: true,
        no_telp: true,
        agama: true,
        jenis_kelamin: true,
        golongan_darah: true,
        rhesus: true,
        created_at: true,
        updated_at: true,
        deleted_at: true
      }
    }),
    db.pasienPolisitemi.count({ where: { deleted_at: null } })
  ]);
  return { pasienPolisitemi, total };
};

export const updatePasienPolisitemi = async (
  kode: string,
  payload: UpdatePasienPolisitemiModel
) => {
  return await db.pasienPolisitemi.update({
    where: { kode },
    data: payload
  });
};

export const deletePasienPolisitemi = async (kode: string) => {
  return await db.pasienPolisitemi.update({
    where: { kode },
    data: { deleted_at: new Date() }
  });
};

export const findLastPasienPolisitemi = async () => {
  return await db.pasienPolisitemi.findFirst({
    orderBy: {
      kode: 'desc'
    }
  });
};
