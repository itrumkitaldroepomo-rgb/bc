import { HTTPException } from '@/exceptions/http-exception';
import { HTTPResponse } from '@/libs/http';
import {
  CreateJenisDarahModel,
  UpdateJenisDarahModel,
  PaginationQuery
} from '@/models/http/master/jenis-darah-model';
import * as jenisDarahRepository from '@/repositories/master/jenis-darah-repository';
import { StatusCodes } from 'http-status-codes';

export const createJenisDarahService = async (
  payload: CreateJenisDarahModel
): Promise<HTTPResponse<any>> => {
  const isExists = await jenisDarahRepository.isJenisDarahExists({ nama: payload.nama });
  if (isExists) {
    throw new HTTPException(StatusCodes.CONFLICT, 'Jenis Darah with this nama already exists');
  }

  // Generate new kode
  const lastJenisDarah = await jenisDarahRepository.findLastJenisDarah();
  let newKode = '001';

  if (lastJenisDarah && !isNaN(parseInt(lastJenisDarah.kode, 10))) {
    const lastKodeInt = parseInt(lastJenisDarah.kode, 10);
    newKode = (lastKodeInt + 1).toString().padStart(3, '0');
  }

  const dataToCreate = {
    ...payload,
    kode: newKode
  };

  const jenisDarah = await jenisDarahRepository.createJenisDarah(dataToCreate);
  return new HTTPResponse()
    .withStatus(StatusCodes.CREATED)
    .withMessage('Jenis Darah created successfully')
    .withData(jenisDarah);
};

export const getJenisDarahByKodeService = async (kode: string): Promise<HTTPResponse<any>> => {
  const jenisDarah = await jenisDarahRepository.findJenisDarahByKode(kode);
  if (!jenisDarah) {
    throw new HTTPException(StatusCodes.NOT_FOUND, 'Jenis Darah not found');
  }
  return new HTTPResponse()
    .withStatus(StatusCodes.OK)
    .withMessage('Jenis Darah retrieved successfully')
    .withData(jenisDarah);
};

export const getAllJenisDarahService = async (
  query: PaginationQuery
): Promise<HTTPResponse<any>> => {
  const { page, per_page } = query;
  const { jenisDarah, total } = await jenisDarahRepository.findAllJenisDarah(page, per_page);

  const response = new HTTPResponse()
    .withStatus(StatusCodes.OK)
    .withMessage('Jenis Darah list retrieved successfully')
    .withData(jenisDarah);

  if (page && per_page) {
    response.withPagination(total, page, per_page);
  }

  return response;
};

export const updateJenisDarahService = async (
  kode: string,
  payload: UpdateJenisDarahModel
): Promise<HTTPResponse<any>> => {
  const existingJenisDarah = await jenisDarahRepository.findJenisDarahByKode(kode);
  if (!existingJenisDarah) {
    throw new HTTPException(StatusCodes.NOT_FOUND, 'Jenis Darah not found');
  }

  if (payload.nama) {
    const isNameTaken = await jenisDarahRepository.isJenisDarahExists({
      nama: payload.nama
    });
    if (isNameTaken && existingJenisDarah.nama !== payload.nama) {
      throw new HTTPException(StatusCodes.CONFLICT, 'Jenis Darah name already taken');
    }
  }

  const jenisDarah = await jenisDarahRepository.updateJenisDarah(kode, payload);
  return new HTTPResponse()
    .withStatus(StatusCodes.OK)
    .withMessage('Jenis Darah updated successfully')
    .withData(jenisDarah);
};

export const deleteJenisDarahService = async (kode: string): Promise<HTTPResponse<any>> => {
  const existingJenisDarah = await jenisDarahRepository.findJenisDarahByKode(kode);
  if (!existingJenisDarah) {
    throw new HTTPException(StatusCodes.NOT_FOUND, 'Jenis Darah not found');
  }
  await jenisDarahRepository.deleteJenisDarah(kode);
  return new HTTPResponse()
    .withStatus(StatusCodes.OK)
    .withMessage('Jenis Darah deleted successfully');
};
