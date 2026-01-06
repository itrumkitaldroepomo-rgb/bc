import { HTTPException } from '@/exceptions/http-exception';
import { HTTPResponse } from '@/libs/http';
import {
  CreateBagianRumahSakitModel,
  UpdateBagianRumahSakitModel,
  PaginationQuery
} from '@/models/http/master/bagian-rs-model';
import * as bagianRumahSakitRepository from '@/repositories/master/bagian-rs-repository';
import { StatusCodes } from 'http-status-codes';

export const createBagianRumahSakitService = async (
  payload: CreateBagianRumahSakitModel
): Promise<HTTPResponse<any>> => {
  const isExists = await bagianRumahSakitRepository.isBagianRumahSakitExists({
    nama: payload.nama
  });
  if (isExists) {
    throw new HTTPException(
      StatusCodes.CONFLICT,
      'Bagian Rumah Sakit with this nama already exists'
    );
  }

  // Generate new kode
  const lastBagianRumahSakit = await bagianRumahSakitRepository.findLastBagianRumahSakit();
  let newKode = '001';

  if (lastBagianRumahSakit && !isNaN(parseInt(lastBagianRumahSakit.kode, 10))) {
    const lastKodeInt = parseInt(lastBagianRumahSakit.kode, 10);
    newKode = (lastKodeInt + 1).toString().padStart(3, '0');
  }

  const dataToCreate = {
    ...payload,
    kode: newKode
  };

  const bagianRumahSakit = await bagianRumahSakitRepository.createBagianRumahSakit(dataToCreate);
  return new HTTPResponse()
    .withStatus(StatusCodes.CREATED)
    .withMessage('Bagian Rumah Sakit created successfully')
    .withData(bagianRumahSakit);
};

export const getBagianRumahSakitByKodeService = async (
  kode: string
): Promise<HTTPResponse<any>> => {
  const bagianRumahSakit = await bagianRumahSakitRepository.findBagianRumahSakitByKode(kode);
  if (!bagianRumahSakit) {
    throw new HTTPException(StatusCodes.NOT_FOUND, 'Bagian Rumah Sakit not found');
  }
  return new HTTPResponse()
    .withStatus(StatusCodes.OK)
    .withMessage('Bagian Rumah Sakit retrieved successfully')
    .withData(bagianRumahSakit);
};

export const getAllBagianRumahSakitService = async (
  query: PaginationQuery
): Promise<HTTPResponse<any>> => {
  const { page, per_page } = query;
  const { bagianRumahSakit, total } = await bagianRumahSakitRepository.findAllBagianRumahSakit(
    page,
    per_page
  );

  const response = new HTTPResponse()
    .withStatus(StatusCodes.OK)
    .withMessage('Bagian Rumah Sakit list retrieved successfully')
    .withData(bagianRumahSakit);

  if (page && per_page) {
    response.withPagination(total, page, per_page);
  }

  return response;
};

export const updateBagianRumahSakitService = async (
  kode: string,
  payload: UpdateBagianRumahSakitModel
): Promise<HTTPResponse<any>> => {
  const existingBagianRumahSakit =
    await bagianRumahSakitRepository.findBagianRumahSakitByKode(kode);
  if (!existingBagianRumahSakit) {
    throw new HTTPException(StatusCodes.NOT_FOUND, 'Bagian Rumah Sakit not found');
  }

  if (payload.nama) {
    const isNameTaken = await bagianRumahSakitRepository.isBagianRumahSakitExists({
      nama: payload.nama
    });
    if (isNameTaken && existingBagianRumahSakit.nama !== payload.nama) {
      throw new HTTPException(StatusCodes.CONFLICT, 'Bagian Rumah Sakit name already taken');
    }
  }

  const bagianRumahSakit = await bagianRumahSakitRepository.updateBagianRumahSakit(kode, payload);
  return new HTTPResponse()
    .withStatus(StatusCodes.OK)
    .withMessage('Bagian Rumah Sakit updated successfully')
    .withData(bagianRumahSakit);
};

export const deleteBagianRumahSakitService = async (kode: string): Promise<HTTPResponse<any>> => {
  const existingBagianRumahSakit =
    await bagianRumahSakitRepository.findBagianRumahSakitByKode(kode);
  if (!existingBagianRumahSakit) {
    throw new HTTPException(StatusCodes.NOT_FOUND, 'Bagian Rumah Sakit not found');
  }
  await bagianRumahSakitRepository.deleteBagianRumahSakit(kode);
  return new HTTPResponse()
    .withStatus(StatusCodes.OK)
    .withMessage('Bagian Rumah Sakit deleted successfully');
};
