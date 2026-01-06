import db from '@/externals/db';
import { UpdateBiayaCrossTestModel } from '@/models/http/master/biaya-cross-test-model';

export const findBiayaCrossTestByKode = async () => {
  return await db.biayaCrossTest.findUnique({ where: { kode: '001', deleted_at: null } });
};

export const updateBiayaCrossTest = async (payload: UpdateBiayaCrossTestModel) => {
  return await db.biayaCrossTest.update({
    where: { kode: '001' },
    data: payload
  });
};
