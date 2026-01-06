import db from '@/externals/db';
import { CreateBankDarahModel, UpdateBankDarahModel } from '@/models/http/master/bank-darah-model';
import { jenisBankDarahEnum } from '../../models/common/enum-model';
import { z } from 'zod';

export const createBankDarah = async (payload: CreateBankDarahModel & { kode: string }) => {
  return await db.bankDarah.create({ data: payload });
};

export const findBankDarahByKode = async (kode: string) => {
  return await db.bankDarah.findUnique({ where: { kode, deleted_at: null } });
};

export const isBankDarahExists = async (criteria: { kode?: string; nama?: string }) => {
  return (
    (await db.bankDarah.count({
      where: {
        OR: [{ kode: criteria.kode }, { nama: criteria.nama }],
        deleted_at: null
      }
    })) > 0
  );
};

export const findAllBankDarah = async (
  page?: number,
  per_page?: number,
  jenis?: z.infer<typeof jenisBankDarahEnum>
) => {
  if (page && per_page) {
    const [bankDarah, total] = await Promise.all([
      db.bankDarah.findMany({
        where: { deleted_at: null, jenis: jenis ?? undefined },
        skip: (page - 1) * per_page,
        take: per_page
      }),
      db.bankDarah.count({ where: { deleted_at: null, jenis: jenis ?? undefined } })
    ]);
    return { bankDarah, total };
  }

  const [bankDarah, total] = await Promise.all([
    db.bankDarah.findMany({ where: { deleted_at: null, jenis: jenis ?? undefined } }),
    db.bankDarah.count({ where: { deleted_at: null, jenis: jenis ?? undefined } })
  ]);
  return { bankDarah, total };
};

export const updateBankDarah = async (kode: string, payload: UpdateBankDarahModel) => {
  return await db.bankDarah.update({
    where: { kode },
    data: payload
  });
};

export const deleteBankDarah = async (kode: string) => {
  return await db.bankDarah.update({
    where: { kode },
    data: { deleted_at: new Date() }
  });
};

export const findLastBankDarah = async () => {
  return await db.bankDarah.findFirst({
    orderBy: {
      kode: 'desc'
    }
  });
};
