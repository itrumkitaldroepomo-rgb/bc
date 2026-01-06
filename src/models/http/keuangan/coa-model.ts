// src/models/Coa.model.ts
import { PosLaporan, PosSaldo } from "@prisma/client";

export type CoaDTO = {
  kd_coa: string;
  kategori_1: string;
  kategori_2: string;
  nama_akun: string;
  possaldo: PosSaldo;
  poslaporan: PosLaporan;
};

export type CoaUpdateDTO = Partial<Omit<CoaDTO, "kd_coa">>;
