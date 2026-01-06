import db from '@/externals/db';

export const isHakAksesExists = async (criteria: { kode?: string; nama?: string }) => {
  return (
    (await db.cabang.count({
      where: {
        OR: [{ kode: criteria.kode }, { nama: criteria.nama }],
        deleted_at: null
      }
    })) > 0
  );
};

export const findHakAksesByKode = async (kode: string) => {
  return await db.hakAkses.findUnique({ where: { kode, deleted_at: null } });
};

export const findAllHakAkses = async (page?: number, per_page?: number) => {
  if (page && per_page) {
    const [hakAkses, total] = await Promise.all([
      db.hakAkses.findMany({
        where: { deleted_at: null },
        skip: (page - 1) * per_page,
        take: per_page
      }),
      db.hakAkses.count({ where: { deleted_at: null } })
    ]);
    return { hakAkses, total };
  }

  const [hakAkses, total] = await Promise.all([
    db.hakAkses.findMany({ where: { deleted_at: null } }),
    db.hakAkses.count({ where: { deleted_at: null } })
  ]);
  return { hakAkses, total };
};
