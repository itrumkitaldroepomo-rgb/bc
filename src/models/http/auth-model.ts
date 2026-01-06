import { z } from 'zod';

export const loginModelValidator = z.object({
  kode: z
    .string({ required_error: 'Kode petugas harus diisi' })
    .length(3, 'Kode harus terdiri dari 3 karakter'),
  password: z.string({ required_error: 'Password harus diisi' })
});

export type LoginModel = z.infer<typeof loginModelValidator>;
