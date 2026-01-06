import { HTTPException } from '@/exceptions/http-exception';
import { HTTPResponse } from '@/libs/http';
import {
  CreatePekerjaanModel,
  UpdatePekerjaanModel,
  PaginationQuery
} from '@/models/http/master/pekerjaan-model';
import * as pekerjaanRepository from '@/repositories/master/pekerjaan-repository';
import { StatusCodes } from 'http-status-codes';

export const createPekerjaanService = async (
  payload: CreatePekerjaanModel
): Promise<HTTPResponse<any>> => {
  const isExists = await pekerjaanRepository.isPekerjaanExists({ nama: payload.nama });
  if (isExists) {
    throw new HTTPException(StatusCodes.CONFLICT, 'Pekerjaan with this nama already exists');
  }

  // Generate new kode
  const lastPekerjaan = await pekerjaanRepository.findLastPekerjaan();
  let newKode = '001';

  if (lastPekerjaan && !isNaN(parseInt(lastPekerjaan.kode, 10))) {
    const lastKodeInt = parseInt(lastPekerjaan.kode, 10);
    newKode = (lastKodeInt + 1).toString().padStart(3, '0');
  }

  const dataToCreate = {
    ...payload,
    kode: newKode
  };

  const pekerjaan = await pekerjaanRepository.createPekerjaan(dataToCreate);
  return new HTTPResponse()
    .withStatus(StatusCodes.CREATED)
    .withMessage('Pekerjaan created successfully')
    .withData(pekerjaan);
};

export const getPekerjaanByKodeService = async (kode: string): Promise<HTTPResponse<any>> => {
  const pekerjaan = await pekerjaanRepository.findPekerjaanByKode(kode);
  if (!pekerjaan) {
    throw new HTTPException(StatusCodes.NOT_FOUND, 'Pekerjaan not found');
  }
  return new HTTPResponse()
    .withStatus(StatusCodes.OK)
    .withMessage('Pekerjaan retrieved successfully')
    .withData(pekerjaan);
};

export const getAllPekerjaanService = async (
  query: PaginationQuery
): Promise<HTTPResponse<any>> => {
  const { page, per_page } = query;
  const { pekerjaan, total } = await pekerjaanRepository.findAllPekerjaan(page, per_page);

  const response = new HTTPResponse()
    .withStatus(StatusCodes.OK)
    .withMessage('Pekerjaan list retrieved successfully')
    .withData(pekerjaan);

  if (page && per_page) {
    response.withPagination(total, page, per_page);
  }

  return response;
};

export const updatePekerjaanService = async (
  kode: string,
  payload: UpdatePekerjaanModel
): Promise<HTTPResponse<any>> => {
  const existingPekerjaan = await pekerjaanRepository.findPekerjaanByKode(kode);
  if (!existingPekerjaan) {
    throw new HTTPException(StatusCodes.NOT_FOUND, 'Pekerjaan not found');
  }

  if (payload.nama) {
    const isNameTaken = await pekerjaanRepository.isPekerjaanExists({
      nama: payload.nama
    });
    if (isNameTaken && existingPekerjaan.nama !== payload.nama) {
      throw new HTTPException(StatusCodes.CONFLICT, 'Pekerjaan name already taken');
    }
  }

  const pekerjaan = await pekerjaanRepository.updatePekerjaan(kode, payload);
  return new HTTPResponse()
    .withStatus(StatusCodes.OK)
    .withMessage('Pekerjaan updated successfully')
    .withData(pekerjaan);
};

export const deletePekerjaanService = async (kode: string): Promise<HTTPResponse<any>> => {
  const existingPekerjaan = await pekerjaanRepository.findPekerjaanByKode(kode);
  if (!existingPekerjaan) {
    throw new HTTPException(StatusCodes.NOT_FOUND, 'Kewarganegaraan not found');
  }
  await pekerjaanRepository.deletePekerjaan(kode);
  return new HTTPResponse()
    .withStatus(StatusCodes.OK)
    .withMessage('Pekerjaan deleted successfully');
};
