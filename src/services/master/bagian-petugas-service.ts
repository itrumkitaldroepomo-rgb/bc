import { HTTPException } from '@/exceptions/http-exception';
import { HTTPResponse } from '@/libs/http';
import {
  CreateBagianPetugasModel,
  UpdateBagianPetugasModel,
  PaginationQuery
} from '@/models/http/master/bagian-petugas-model';
import * as bagianPetugasRepository from '@/repositories/master/bagian-petugas-repository';
import { StatusCodes } from 'http-status-codes';

export const createBagianPetugasService = async (
  payload: CreateBagianPetugasModel
): Promise<HTTPResponse<any>> => {
  const isExists = await bagianPetugasRepository.isBagianPetugasExists({ nama: payload.nama });
  if (isExists) {
    throw new HTTPException(StatusCodes.CONFLICT, 'Bagian Petugas with this nama already exists');
  }

  // Generate new kode
  const lastBagianPetugas = await bagianPetugasRepository.findLastBagianPetugas();
  let newKode = '001';

  if (lastBagianPetugas && !isNaN(parseInt(lastBagianPetugas.kode, 10))) {
    const lastKodeInt = parseInt(lastBagianPetugas.kode, 10);
    newKode = (lastKodeInt + 1).toString().padStart(3, '0');
  }

  const dataToCreate = {
    ...payload,
    kode: newKode
  };

  const bagianPetugas = await bagianPetugasRepository.createBagianPetugas(dataToCreate);
  return new HTTPResponse()
    .withStatus(StatusCodes.CREATED)
    .withMessage('Bagian Petugas created successfully')
    .withData(bagianPetugas);
};

export const getBagianPetugasByKodeService = async (kode: string): Promise<HTTPResponse<any>> => {
  const bagianPetugas = await bagianPetugasRepository.findBagianPetugasByKode(kode);
  if (!bagianPetugas) {
    throw new HTTPException(StatusCodes.NOT_FOUND, 'Bagian Petugas not found');
  }
  return new HTTPResponse()
    .withStatus(StatusCodes.OK)
    .withMessage('Bagian Petugas retrieved successfully')
    .withData(bagianPetugas);
};

export const getAllBagianPetugasService = async (
  query: PaginationQuery
): Promise<HTTPResponse<any>> => {
  const { page, per_page } = query;
  const { bagianPetugas, total } = await bagianPetugasRepository.findAllBagianPetugas(
    page,
    per_page
  );

  const response = new HTTPResponse()
    .withStatus(StatusCodes.OK)
    .withMessage('Bagian Petugas list retrieved successfully')
    .withData(bagianPetugas);

  if (page && per_page) {
    response.withPagination(total, page, per_page);
  }

  return response;
};

export const updateBagianPetugasService = async (
  kode: string,
  payload: UpdateBagianPetugasModel
): Promise<HTTPResponse<any>> => {
  const existingBagianPetugas = await bagianPetugasRepository.findBagianPetugasByKode(kode);
  if (!existingBagianPetugas) {
    throw new HTTPException(StatusCodes.NOT_FOUND, 'Bagian Petugas not found');
  }

  if (payload.nama) {
    const isNameTaken = await bagianPetugasRepository.isBagianPetugasExists({ nama: payload.nama });
    if (isNameTaken && existingBagianPetugas.nama !== payload.nama) {
      throw new HTTPException(StatusCodes.CONFLICT, 'Bagian Petugas name already taken');
    }
  }

  const bagianPetugas = await bagianPetugasRepository.updateBagianPetugas(kode, payload);
  return new HTTPResponse()
    .withStatus(StatusCodes.OK)
    .withMessage('Bagian Petugas updated successfully')
    .withData(bagianPetugas);
};

export const deleteBagianPetugasService = async (kode: string): Promise<HTTPResponse<any>> => {
  const existingBagianPetugas = await bagianPetugasRepository.findBagianPetugasByKode(kode);
  if (!existingBagianPetugas) {
    throw new HTTPException(StatusCodes.NOT_FOUND, 'Bagian Petugas not found');
  }
  await bagianPetugasRepository.deleteBagianPetugas(kode);
  return new HTTPResponse()
    .withStatus(StatusCodes.OK)
    .withMessage('Bagian Petugas deleted successfully');
};
