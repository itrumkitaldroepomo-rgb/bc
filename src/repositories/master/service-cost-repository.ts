import db from '@/externals/db';
import {
  CreateServiceCostModel,
  UpdateServiceCostModel
} from '@/models/http/master/service-cost-model';

export const createServiceCost = async (payload: CreateServiceCostModel & { kode: string }) => {
  return await db.serviceCost.create({ data: payload });
};

export const findServiceCostByKode = async (kode: string) => {
  return await db.serviceCost.findUnique({
    where: { kode, deleted_at: null },
    select: {
      kode: true,
      jenis: true,
      biaya: true,
      jenis_biaya: {
        select: {
          kode: true,
          nama: true
        }
      },
      kelompok_biaya: {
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

export const isServiceCostExists = async (criteria: { kode?: string }) => {
  return (
    (await db.serviceCost.count({
      where: {
        OR: [{ kode: criteria.kode }],
        deleted_at: null
      }
    })) > 0
  );
};

export const findAllServiceCost = async (page?: number, per_page?: number) => {
  if (page && per_page) {
    const [serviceCost, total] = await Promise.all([
      db.serviceCost.findMany({
        where: { deleted_at: null },
        skip: (page - 1) * per_page,
        take: per_page
      }),
      db.serviceCost.count({ where: { deleted_at: null } })
    ]);
    return { serviceCost, total };
  }

  const [serviceCost, total] = await Promise.all([
    db.serviceCost.findMany({ where: { deleted_at: null } }),
    db.serviceCost.count({ where: { deleted_at: null } })
  ]);
  return { serviceCost, total };
};

export const updateServiceCost = async (kode: string, payload: UpdateServiceCostModel) => {
  return await db.serviceCost.update({
    where: { kode },
    data: payload
  });
};

export const deleteServiceCost = async (kode: string) => {
  return await db.serviceCost.update({
    where: { kode },
    data: { deleted_at: new Date() }
  });
};

export const findLastServiceCost = async () => {
  return await db.serviceCost.findFirst({
    orderBy: {
      kode: 'desc'
    }
  });
};
