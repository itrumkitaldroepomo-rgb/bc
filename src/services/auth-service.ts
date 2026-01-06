import { HTTPResponse } from '@/libs/http';
import { LoginModel } from '@/models/http/auth-model';
import * as petugasRepository from '@/repositories/master/petugas-repository';
import { compareBcrypt } from '@/utils/crypto-utils';
import { signJWT } from '@/utils/jwt-utils';
import { StatusCodes } from 'http-status-codes';

export const loginService = async (payload: LoginModel): Promise<HTTPResponse<any>> => {
  try {
    const petugas = await petugasRepository.findPetugasByKode(payload.kode);

    if (!petugas) {
      return new HTTPResponse()
        .withStatus(StatusCodes.UNAUTHORIZED)
        .withMessage('Kode atau password salah');
    }

    const isPasswordMatch = await compareBcrypt(payload.password, petugas.password);

    if (!isPasswordMatch) {
      return new HTTPResponse()
        .withStatus(StatusCodes.UNAUTHORIZED)
        .withMessage('Kode atau password salah');
    }

    const { password: _, ...petugasData } = petugas;

    const token = signJWT({
      kode: petugas.kode,
      nama: petugas.nama,
      kode_cabang: petugas.cabang.kode
    });

    return new HTTPResponse().withStatus(StatusCodes.OK).withMessage('Login successful').withData({
      petugas: petugasData,
      token
    });
  } catch (error: any) {
    console.error('Error in loginService:', error);

    const message =
      typeof error?.message === 'string' ? error.message : 'Terjadi kesalahan yang tidak diketahui';

    return new HTTPResponse()
      .withStatus(StatusCodes.INTERNAL_SERVER_ERROR)
      .withMessage(`Terjadi kesalahan server: ${message}`);
  }
};

export class AuthService {
  static async login(payload: LoginModel): Promise<HTTPResponse<any>> {
    try {
      const petugas = await petugasRepository.findPetugasByKode(payload.kode);

      if (!petugas) {
        return new HTTPResponse()
          .withStatus(StatusCodes.UNAUTHORIZED)
          .withMessage("Kode atau password salah");
      }

      const isPasswordMatch = await compareBcrypt(payload.password, petugas.password);

      if (!isPasswordMatch) {
        return new HTTPResponse()
          .withStatus(StatusCodes.UNAUTHORIZED)
          .withMessage("Kode atau password salah");
      }

      const { password: _, ...petugasData } = petugas;

      const token = signJWT({
        kode: petugas.kode,
        nama: petugas.nama,
        kode_cabang: petugas.cabang.kode,
      });

      return new HTTPResponse()
        .withStatus(StatusCodes.OK)
        .withMessage("Login successful")
        .withData({ petugas: petugasData, token });
    } catch (error: any) {
      console.error("Error in AuthService.login:", error);

      return new HTTPResponse()
        .withStatus(StatusCodes.INTERNAL_SERVER_ERROR)
        .withMessage("Terjadi kesalahan server");
    }
  }
}
