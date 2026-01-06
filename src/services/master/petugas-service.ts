import { HTTPException } from '@/exceptions/http-exception';
import { HTTPResponse } from '@/libs/http';
import {
  CreatePetugasModel,
  PaginationQuery,
  UpdateHakAksesPetugasModel,
  UpdatePetugasModel
} from '@/models/http/master/petugas-model';
import * as petugasRepository from '@/repositories/master/petugas-repository';
import * as cabangRepository from '@/repositories/master/cabang-repository';
import * as jabatanRepository from '@/repositories/master/jabatan-repository';
import * as bagianPetugasRepository from '@/repositories/master/bagian-petugas-repository';
import { hashBcrypt } from '@/utils/crypto-utils';
import { StatusCodes } from 'http-status-codes';

export const createPetugasService = async (
  payload: CreatePetugasModel,
  kode_cabang: string
): Promise<HTTPResponse<any>> => {
  const isNamaExists = await petugasRepository.isPetugasExists({ nama: payload.nama });
  if (isNamaExists) {
    throw new HTTPException(StatusCodes.CONFLICT, 'Petugas with this name already exists');
  }

  const cabang = await cabangRepository.findCabangByKode(kode_cabang);
  if (!cabang) {
    throw new HTTPException(StatusCodes.NOT_FOUND, 'Cabang from creator token not found');
  }

  const jabatan = await jabatanRepository.findJabatanByKode(payload.kode_jabatan);
  if (!jabatan) {
    throw new HTTPException(StatusCodes.NOT_FOUND, 'Jabatan not found');
  }

  const bagianPetugas = await bagianPetugasRepository.findBagianPetugasByKode(payload.kode_bagian);
  if (!bagianPetugas) {
    throw new HTTPException(StatusCodes.NOT_FOUND, 'Bagian Petugas not found');
  }

  payload.password = await hashBcrypt(payload.password);

  const dataToCreate = {
    ...payload,
    kode_cabang: kode_cabang
  };

  const petugas = await petugasRepository.createPetugas(dataToCreate);
  const { password: _, ...petugasWithoutPassword } = petugas;

  return new HTTPResponse()
    .withStatus(StatusCodes.CREATED)
    .withMessage('Petugas created successfully')
    .withData(petugasWithoutPassword);
};

export const getPetugasByKodeService = async (kode: string): Promise<HTTPResponse<any>> => {
  const petugas = await petugasRepository.findPetugasByKode(kode);
  if (!petugas) {
    throw new HTTPException(StatusCodes.NOT_FOUND, 'Petugas not found');
  }
  const { password: _, ...petugasWithoutPassword } = petugas;
  return new HTTPResponse()
    .withStatus(StatusCodes.OK)
    .withMessage('Petugas retrieved successfully')
    .withData(petugasWithoutPassword);
};

export const getAllPetugasService = async (query: PaginationQuery): Promise<HTTPResponse<any>> => {
  const { page, per_page } = query;
  const { petugas, total } = await petugasRepository.findAllPetugas(page ?? 1, per_page ?? 10);

  return new HTTPResponse()
    .withStatus(StatusCodes.OK)
    .withMessage('Petugas list retrieved successfully')
    .withData(petugas)
    .withPagination(total, page ?? 1, per_page ?? 10);
};

export const updatePetugasService = async (
  kode: string,
  payload: UpdatePetugasModel
): Promise<HTTPResponse<any>> => {
  const existingPetugas = await petugasRepository.findPetugasByKode(kode);
  if (!existingPetugas) {
    throw new HTTPException(StatusCodes.NOT_FOUND, 'Petugas not found');
  }

  if (payload.nama) {
    const isNameTaken = await petugasRepository.isPetugasExists({ nama: payload.nama });
    if (isNameTaken && existingPetugas.nama !== payload.nama) {
      throw new HTTPException(StatusCodes.CONFLICT, 'Petugas name already taken');
    }
  }

  if (payload.password) {
    payload.password = await hashBcrypt(payload.password);
  }

  if (!payload.alamat_2) {
    payload.alamat_2 = null;
  }

  const petugas = await petugasRepository.updatePetugas(kode, payload);
  const { password: _, ...petugasWithoutPassword } = petugas;
  return new HTTPResponse()
    .withStatus(StatusCodes.OK)
    .withMessage('Petugas updated successfully')
    .withData(petugasWithoutPassword);
};

export const updateHakAksesPetugasService = async (
  kode: string,
  payload: UpdateHakAksesPetugasModel
): Promise<HTTPResponse<any>> => {
  const existingPetugas = await petugasRepository.findPetugasByKode(kode);
  if (!existingPetugas) {
    throw new HTTPException(StatusCodes.NOT_FOUND, 'Petugas not found');
  }

  await petugasRepository.updateHakAksesPetugas(kode, payload);
  return new HTTPResponse()
    .withStatus(StatusCodes.OK)
    .withMessage('Hak akses petugas updated successfully');
};

export const deletePetugasService = async (kode: string): Promise<HTTPResponse<any>> => {
  const existingPetugas = await petugasRepository.findPetugasByKode(kode);
  if (!existingPetugas) {
    throw new HTTPException(StatusCodes.NOT_FOUND, 'Petugas not found');
  }
  await petugasRepository.deletePetugas(kode);
  return new HTTPResponse().withStatus(StatusCodes.OK).withMessage('Petugas deleted successfully');
};
