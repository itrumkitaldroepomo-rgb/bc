import { z } from 'zod';
import {
  Agama,
  GolonganDarah,
  JenisKelamin,
  Rhesus,
  JenisBankDarah,
  JenisBarang,

} from '@prisma/client';

export const agamaEnum = z.nativeEnum(Agama);
export const golonganDarahEnum = z.nativeEnum(GolonganDarah);
export const jenisKelaminEnum = z.nativeEnum(JenisKelamin);
export const rhesusEnum = z.nativeEnum(Rhesus);
export const jenisBankDarahEnum = z.nativeEnum(JenisBankDarah);
export const jenisBarangEnum = z.nativeEnum(JenisBarang);
