import { NextFunction, Request, Response } from 'express';

export type Middleware = (req: Request, res: Response, next: NextFunction) => void;

export type AuthJWTPayload = {
  kode: string;
  nama: string;
  kode_cabang: string;
};
