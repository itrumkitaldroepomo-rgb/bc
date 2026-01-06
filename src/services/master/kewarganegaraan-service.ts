import { HTTPException } from '@/exceptions/http-exception';
import { HTTPResponse } from '@/libs/http';
import {
  CreateKewarganegaraanModel,
  UpdateKewarganegaraanModel,
  PaginationQuery
} from '@/models/http/master/kewarganegaraan-model';
import * as kewarganegaraanRepository from '@/repositories/master/kewarganegaraan-repository';
import { StatusCodes } from 'http-status-codes';

export const createKewarganegaraanService = async (
  payload: CreateKewarganegaraanModel
): Promise<HTTPResponse<any>> => {
  const isExists = await kewarganegaraanRepository.isKewarganegaraanExists({ nama: payload.nama });
  if (isExists) {
    throw new HTTPException(StatusCodes.CONFLICT, 'Kewarganegaraan with this nama already exists');
  }

  // Generate new kode
  const lastKewarganegaraan = await kewarganegaraanRepository.findLastKewarganegaraan();
  let newKode = '001';

  if (lastKewarganegaraan && !isNaN(parseInt(lastKewarganegaraan.kode, 10))) {
    const lastKodeInt = parseInt(lastKewarganegaraan.kode, 10);
    newKode = (lastKodeInt + 1).toString().padStart(3, '0');
  }

  const dataToCreate = {
    ...payload,
    kode: newKode
  };

  const kewarganegaraan = await kewarganegaraanRepository.createKewarganegaraan(dataToCreate);
  return new HTTPResponse()
    .withStatus(StatusCodes.CREATED)
    .withMessage('Kewarganegaraan created successfully')
    .withData(kewarganegaraan);
};

export const getKewarganegaraanByKodeService = async (kode: string): Promise<HTTPResponse<any>> => {
  const kewarganegaraan = await kewarganegaraanRepository.findKewarganegaraanByKode(kode);
  if (!kewarganegaraan) {
    throw new HTTPException(StatusCodes.NOT_FOUND, 'Kewarganegaraan not found');
  }
  return new HTTPResponse()
    .withStatus(StatusCodes.OK)
    .withMessage('Kewarganegaraan retrieved successfully')
    .withData(kewarganegaraan);
};

export const getAllKewarganegaraanService = async (
  query: PaginationQuery
): Promise<HTTPResponse<any>> => {
  const { page, per_page } = query;
  const { kewarganegaraan, total } = await kewarganegaraanRepository.findAllKewarganegaraan(
    page,
    per_page
  );

  const response = new HTTPResponse()
    .withStatus(StatusCodes.OK)
    .withMessage('Kewarganegaraan list retrieved successfully')
    .withData(kewarganegaraan);

  if (page && per_page) {
    response.withPagination(total, page, per_page);
  }

  return response;
};

export const updateKewarganegaraanService = async (
  kode: string,
  payload: UpdateKewarganegaraanModel
): Promise<HTTPResponse<any>> => {
  const existingKewarganegaraan = await kewarganegaraanRepository.findKewarganegaraanByKode(kode);
  if (!existingKewarganegaraan) {
    throw new HTTPException(StatusCodes.NOT_FOUND, 'Kewarganegaraan not found');
  }

  if (payload.nama) {
    const isNameTaken = await kewarganegaraanRepository.isKewarganegaraanExists({
      nama: payload.nama
    });
    if (isNameTaken && existingKewarganegaraan.nama !== payload.nama) {
      throw new HTTPException(StatusCodes.CONFLICT, 'Kewarganegaraan name already taken');
    }
  }

  const kewarganegaraan = await kewarganegaraanRepository.updateKewarganegaraan(kode, payload);
  return new HTTPResponse()
    .withStatus(StatusCodes.OK)
    .withMessage('Kewarganegaraan updated successfully')
    .withData(kewarganegaraan);
};

export const deleteKewarganegaraanService = async (kode: string): Promise<HTTPResponse<any>> => {
  const existingKewarganegaraan = await kewarganegaraanRepository.findKewarganegaraanByKode(kode);
  if (!existingKewarganegaraan) {
    throw new HTTPException(StatusCodes.NOT_FOUND, 'Kewarganegaraan not found');
  }
  await kewarganegaraanRepository.deleteKewarganegaraan(kode);
  return new HTTPResponse()
    .withStatus(StatusCodes.OK)
    .withMessage('Kewarganegaraan deleted successfully');
};
