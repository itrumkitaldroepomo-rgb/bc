import { HTTPException } from '@/exceptions/http-exception';
import { HTTPResponse } from '@/libs/http';
import {
  CreateKelompokBiayaModel,
  UpdateKelompokBiayaModel,
  PaginationQuery
} from '@/models/http/master/kelompok-biaya-model';
import * as kelompokBiayaRepository from '@/repositories/master/kelompok-biaya-repository';
import { StatusCodes } from 'http-status-codes';

export const createKelompokBiayaService = async (
  payload: CreateKelompokBiayaModel
): Promise<HTTPResponse<any>> => {
  const isExists = await kelompokBiayaRepository.isKelompokBiayaExists({ nama: payload.nama });
  if (isExists) {
    throw new HTTPException(StatusCodes.CONFLICT, 'Kelompok Biaya with this nama already exists');
  }

  // Generate new kode
  const lastKelompokBiaya = await kelompokBiayaRepository.findLastKelompokBiaya();
  let newKode = '001';

  if (lastKelompokBiaya && !isNaN(parseInt(lastKelompokBiaya.kode, 10))) {
    const lastKodeInt = parseInt(lastKelompokBiaya.kode, 10);
    newKode = (lastKodeInt + 1).toString().padStart(3, '0');
  }

  const dataToCreate = {
    ...payload,
    kode: newKode
  };

  const kelompokBiaya = await kelompokBiayaRepository.createKelompokBiaya(dataToCreate);
  return new HTTPResponse()
    .withStatus(StatusCodes.CREATED)
    .withMessage('Kelompok Biaya created successfully')
    .withData(kelompokBiaya);
};

export const getKelompokBiayaByKodeService = async (kode: string): Promise<HTTPResponse<any>> => {
  const kelompokBiaya = await kelompokBiayaRepository.findKelompokBiayaByKode(kode);
  if (!kelompokBiaya) {
    throw new HTTPException(StatusCodes.NOT_FOUND, 'Kelompok Biaya not found');
  }
  return new HTTPResponse()
    .withStatus(StatusCodes.OK)
    .withMessage('Kelompok Biaya retrieved successfully')
    .withData(kelompokBiaya);
};

export const getAllKelompokBiayaService = async (
  query: PaginationQuery
): Promise<HTTPResponse<any>> => {
  const { page, per_page } = query;
  const { kelompokBiaya, total } = await kelompokBiayaRepository.findAllKelompokBiaya(
    page,
    per_page
  );

  const response = new HTTPResponse()
    .withStatus(StatusCodes.OK)
    .withMessage('Kelompok Biaya list retrieved successfully')
    .withData(kelompokBiaya);

  if (page && per_page) {
    response.withPagination(total, page, per_page);
  }

  return response;
};

export const updateKelompokBiayaService = async (
  kode: string,
  payload: UpdateKelompokBiayaModel
): Promise<HTTPResponse<any>> => {
  const existingKelompokBiaya = await kelompokBiayaRepository.findKelompokBiayaByKode(kode);
  if (!existingKelompokBiaya) {
    throw new HTTPException(StatusCodes.NOT_FOUND, 'Kelompok Biaya not found');
  }

  if (payload.nama) {
    const isNameTaken = await kelompokBiayaRepository.isKelompokBiayaExists({
      nama: payload.nama
    });
    if (isNameTaken && existingKelompokBiaya.nama !== payload.nama) {
      throw new HTTPException(StatusCodes.CONFLICT, 'Kelompok Biaya name already taken');
    }
  }

  const kelompokBiaya = await kelompokBiayaRepository.updateKelompokBiaya(kode, payload);
  return new HTTPResponse()
    .withStatus(StatusCodes.OK)
    .withMessage('Kelompok Biaya updated successfully')
    .withData(kelompokBiaya);
};

export const deleteKelompokBiayaService = async (kode: string): Promise<HTTPResponse<any>> => {
  const existingKelompokBiaya = await kelompokBiayaRepository.findKelompokBiayaByKode(kode);
  if (!existingKelompokBiaya) {
    throw new HTTPException(StatusCodes.NOT_FOUND, 'Kelompok Biaya not found');
  }
  await kelompokBiayaRepository.deleteKelompokBiaya(kode);
  return new HTTPResponse()
    .withStatus(StatusCodes.OK)
    .withMessage('Kelompok Biaya deleted successfully');
};
