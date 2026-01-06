import { HTTPException } from '@/exceptions/http-exception';
import { HTTPResponse } from '@/libs/http';
import {
  CreateWilayahModel,
  UpdateWilayahModel,
  PaginationQuery
} from '@/models/http/master/wilayah-model';
import * as wilayahRepository from '@/repositories/master/wilayah-repository';
import { StatusCodes } from 'http-status-codes';

export const createWilayahService = async (
  payload: CreateWilayahModel
): Promise<HTTPResponse<any>> => {
  const isExists = await wilayahRepository.isWilayahExists({ nama: payload.nama });
  if (isExists) {
    throw new HTTPException(StatusCodes.CONFLICT, 'Wilayah with this nama already exists');
  }

  // Generate new kode
  const lastWilayah = await wilayahRepository.findLastWilayah();
  let newKode = '001';

  if (lastWilayah && !isNaN(parseInt(lastWilayah.kode, 10))) {
    const lastKodeInt = parseInt(lastWilayah.kode, 10);
    newKode = (lastKodeInt + 1).toString().padStart(3, '0');
  }

  const dataToCreate = {
    ...payload,
    kode: newKode
  };

  const wilayah = await wilayahRepository.createWilayah(dataToCreate);
  return new HTTPResponse()
    .withStatus(StatusCodes.CREATED)
    .withMessage('Wilayah created successfully')
    .withData(wilayah);
};

export const getWilayahByKodeService = async (kode: string): Promise<HTTPResponse<any>> => {
  const wilayah = await wilayahRepository.findWilayahByKode(kode);
  if (!wilayah) {
    throw new HTTPException(StatusCodes.NOT_FOUND, 'Wilayah not found');
  }
  return new HTTPResponse()
    .withStatus(StatusCodes.OK)
    .withMessage('Wilayah retrieved successfully')
    .withData(wilayah);
};

export const getAllWilayahService = async (query: PaginationQuery): Promise<HTTPResponse<any>> => {
  const { page, per_page } = query;
  const { wilayah, total } = await wilayahRepository.findAllWilayah(page, per_page);

  const response = new HTTPResponse()
    .withStatus(StatusCodes.OK)
    .withMessage('Wilayah list retrieved successfully')
    .withData(wilayah);

  if (page && per_page) {
    response.withPagination(total, page, per_page);
  }

  return response;
};

export const updateWilayahService = async (
  kode: string,
  payload: UpdateWilayahModel
): Promise<HTTPResponse<any>> => {
  const existingWilayah = await wilayahRepository.findWilayahByKode(kode);
  if (!existingWilayah) {
    throw new HTTPException(StatusCodes.NOT_FOUND, 'Wilayah not found');
  }

  if (payload.nama) {
    const isNameTaken = await wilayahRepository.isWilayahExists({
      nama: payload.nama
    });
    if (isNameTaken && existingWilayah.nama !== payload.nama) {
      throw new HTTPException(StatusCodes.CONFLICT, 'Wilayah name already taken');
    }
  }

  const wilayah = await wilayahRepository.updateWilayah(kode, payload);
  return new HTTPResponse()
    .withStatus(StatusCodes.OK)
    .withMessage('Wilayah updated successfully')
    .withData(wilayah);
};

export const deleteWilayahService = async (kode: string): Promise<HTTPResponse<any>> => {
  const existingWilayah = await wilayahRepository.findWilayahByKode(kode);
  if (!existingWilayah) {
    throw new HTTPException(StatusCodes.NOT_FOUND, 'Wilayah not found');
  }
  await wilayahRepository.deleteWilayah(kode);
  return new HTTPResponse().withStatus(StatusCodes.OK).withMessage('Wilayah deleted successfully');
};
