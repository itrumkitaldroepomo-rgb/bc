import { HTTPException } from '@/exceptions/http-exception';
import { HTTPResponse } from '@/libs/http';
import {
  CreateJenisBiayaModel,
  UpdateJenisBiayaModel,
  PaginationQuery
} from '@/models/http/master/jenis-biaya-model';
import * as jenisBiayaRepository from '@/repositories/master/jenis-biaya-repository';
import { StatusCodes } from 'http-status-codes';

export const createJenisBiayaService = async (
  payload: CreateJenisBiayaModel
): Promise<HTTPResponse<any>> => {
  const isExists = await jenisBiayaRepository.isJenisBiayaExists({ nama: payload.nama });
  if (isExists) {
    throw new HTTPException(StatusCodes.CONFLICT, 'Jenis Biaya with this nama already exists');
  }

  // Generate new kode
  const lastJenisBiaya = await jenisBiayaRepository.findLastJenisBiaya();
  let newKode = '001';

  if (lastJenisBiaya && !isNaN(parseInt(lastJenisBiaya.kode, 10))) {
    const lastKodeInt = parseInt(lastJenisBiaya.kode, 10);
    newKode = (lastKodeInt + 1).toString().padStart(3, '0');
  }

  const dataToCreate = {
    ...payload,
    kode: newKode
  };

  const jenisBiaya = await jenisBiayaRepository.createJenisBiaya(dataToCreate);
  return new HTTPResponse()
    .withStatus(StatusCodes.CREATED)
    .withMessage('Jenis Biaya created successfully')
    .withData(jenisBiaya);
};

export const getJenisBiayaByKodeService = async (kode: string): Promise<HTTPResponse<any>> => {
  const jenisBiaya = await jenisBiayaRepository.findJenisBiayaByKode(kode);
  if (!jenisBiaya) {
    throw new HTTPException(StatusCodes.NOT_FOUND, 'Jenis Biaya not found');
  }
  return new HTTPResponse()
    .withStatus(StatusCodes.OK)
    .withMessage('Jenis Biaya retrieved successfully')
    .withData(jenisBiaya);
};

export const getAllJenisBiayaService = async (
  query: PaginationQuery
): Promise<HTTPResponse<any>> => {
  const { page, per_page } = query;
  const { jenisBiaya, total } = await jenisBiayaRepository.findAllJenisBiaya(page, per_page);

  const response = new HTTPResponse()
    .withStatus(StatusCodes.OK)
    .withMessage('Jenis Biaya list retrieved successfully')
    .withData(jenisBiaya);

  if (page && per_page) {
    response.withPagination(total, page, per_page);
  }

  return response;
};

export const updateJenisBiayaService = async (
  kode: string,
  payload: UpdateJenisBiayaModel
): Promise<HTTPResponse<any>> => {
  const existingJenisBiaya = await jenisBiayaRepository.findJenisBiayaByKode(kode);
  if (!existingJenisBiaya) {
    throw new HTTPException(StatusCodes.NOT_FOUND, 'Jenis Biaya not found');
  }

  if (payload.nama) {
    const isNameTaken = await jenisBiayaRepository.isJenisBiayaExists({
      nama: payload.nama
    });
    if (isNameTaken && existingJenisBiaya.nama !== payload.nama) {
      throw new HTTPException(StatusCodes.CONFLICT, 'Jenis Biaya name already taken');
    }
  }

  const jenisBiaya = await jenisBiayaRepository.updateJenisBiaya(kode, payload);
  return new HTTPResponse()
    .withStatus(StatusCodes.OK)
    .withMessage('Jenis Biaya updated successfully')
    .withData(jenisBiaya);
};

export const deleteJenisBiayaService = async (kode: string): Promise<HTTPResponse<any>> => {
  const existingJenisBiaya = await jenisBiayaRepository.findJenisBiayaByKode(kode);
  if (!existingJenisBiaya) {
    throw new HTTPException(StatusCodes.NOT_FOUND, 'Jenis Biaya not found');
  }
  await jenisBiayaRepository.deleteJenisBiaya(kode);
  return new HTTPResponse()
    .withStatus(StatusCodes.OK)
    .withMessage('Jenis Biaya deleted successfully');
};
