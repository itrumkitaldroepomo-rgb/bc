import { HTTPException } from '@/exceptions/http-exception';
import { findHakAksesPetugasByKode } from '@/repositories/master/petugas-repository';
// import { Middleware } from '@/types/common';
import { NextFunction, Request, Response } from 'express';
import { StatusCodes } from 'http-status-codes';

export const checkHakAkses = (requiredHakAkses: string | string[]) => {
  const required = Array.isArray(requiredHakAkses) ? requiredHakAkses : [requiredHakAkses];

  return async (req: Request, _: Response, next: NextFunction) => {
    try {
      const kodePetugas = req.user?.kode;
      if (!kodePetugas) {
        throw new HTTPException(StatusCodes.UNAUTHORIZED, 'Unauthorized');
      }

      const hakAkses = await findHakAksesPetugasByKode(kodePetugas);
      if (!hakAkses) {
        throw new HTTPException(StatusCodes.FORBIDDEN, 'Unauthorized: insufficient access');
      }

      const namaHakAkses = hakAkses.map((hak) => hak.hak_akses.nama);

      const hasAllPermissions = required.every((hakAkses) => namaHakAkses.includes(hakAkses));
      if (!hasAllPermissions) {
        throw new HTTPException(StatusCodes.FORBIDDEN, 'Unauthorized: insufficient access');
      }

      return next();
    } catch (err) {
      return next(err);
    }
  };
};
