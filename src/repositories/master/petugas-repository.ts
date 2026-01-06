import path from 'path';
import { bucketName, minioClient } from '@/externals/bucket';
import db from '@/externals/db';
import {
  CreatePetugasModel,
  UpdateHakAksesPetugasModel,
  UpdatePetugasModel
} from '@/models/http/master/petugas-model';
import { generateId } from '@/utils/prisma-utils';

export const createPetugas = async (payload: CreatePetugasModel & { kode_cabang: string }) => {
  const name = payload.nama.trim();
  const prefix = name[0].toUpperCase();

  const kode = await generateId({ modelName: 'petugas', prefix: prefix, length: 2 });

  const ext = path.extname(payload.tanda_tangan.originalname);
  const objectName = `${kode}${ext}`;
  await minioClient.putObject(bucketName, objectName, payload.tanda_tangan.buffer);

  return await db.petugas.create({
    data: {
      kode: kode,
      ...payload,
      tanda_tangan: `${bucketName}/${objectName}`
    }
  });
};

export const findPetugasByKode = async (kode: string) => {
  const petugas = await db.petugas.findUnique({
    where: { kode, deleted_at: null },
    select: {
      kode: true,
      nama: true,
      alamat_1: true,
      alamat_2: true,
      kode_pos: true,
      no_telp: true,
      password: true,
      cabang: {
        select: {
          kode: true,
          nama: true
        }
      },
      bagian: {
        select: {
          kode: true,
          nama: true
        }
      },
      jabatan: {
        select: {
          kode: true,
          nama: true
        }
      },
      hak_akses: {
        select: {
          hak_akses: {
            select: {
              kode: true,
              nama: true,
              description: true
            }
          }
        }
      },
      tanda_tangan: true,
      created_at: true,
      updated_at: true,
      deleted_at: true
    }
  });

  if (!petugas) return null;

  const flattenedPetugas = {
    ...petugas,
    hak_akses: petugas.hak_akses.map((item) => item.hak_akses)
  };

  const objectName = flattenedPetugas.tanda_tangan?.replace(`${bucketName}/`, '');
  const signedUrl = await minioClient.presignedGetObject(bucketName, objectName, 60 * 60);

  return {
    ...flattenedPetugas,
    tanda_tangan: signedUrl
  };
};

export const findHakAksesPetugasByKode = async (kode: string) => {
  return await db.hakAksesPetugas.findMany({
    where: { kode_petugas: kode, deleted_at: null },
    select: {
      created_at: true,
      updated_at: true,
      deleted_at: true,
      hak_akses: true
    }
  });
};

export const updateHakAksesPetugas = async (
  kode: string,
  { hak_akses }: UpdateHakAksesPetugasModel
) => {
  await db.hakAksesPetugas.deleteMany({
    where: { kode_petugas: kode }
  });
  return await db.hakAksesPetugas.createMany({
    data: hak_akses.map((kode_hak_akses) => ({
      kode_petugas: kode,
      kode_hak_akses: kode_hak_akses
    }))
  });
};

export const isPetugasExists = async (criteria: { kode?: string; nama?: string }) => {
  return (
    (await db.petugas.count({
      where: {
        OR: [{ kode: criteria.kode }, { nama: criteria.nama }],
        deleted_at: null
      }
    })) > 0
  );
};

export const findAllPetugas = async (page: number, per_page: number) => {
  const [petugas, total] = await Promise.all([
    db.petugas.findMany({
      where: { deleted_at: null },
      skip: (page - 1) * per_page,
      take: per_page,
      select: {
        kode: true,
        nama: true,
        alamat_1: true,
        alamat_2: true,
        kode_pos: true,
        no_telp: true,
        kode_cabang: true,
        kode_jabatan: true,
        kode_bagian: true,
        created_at: true,
        updated_at: true
      }
    }),
    db.petugas.count({ where: { deleted_at: null } })
  ]);
  return { petugas, total };
};

export const updatePetugas = async (kode: string, payload: UpdatePetugasModel) => {
  return await db.petugas.update({
    where: { kode },
    data: payload
  });
};

export const deletePetugas = async (kode: string) => {
  return await db.petugas.update({
    where: { kode },
    data: { deleted_at: new Date() }
  });
};
