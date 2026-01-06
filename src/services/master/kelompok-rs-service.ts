import { HTTPException } from '@/exceptions/http-exception';
import { HTTPResponse } from '@/libs/http';
import {
  CreateKelompokRumahSakitModel,
  UpdateKelompokRumahSakitModel,
  PaginationQuery
} from '@/models/http/master/kelompok-rs-model';
import * as kelompokRumahSakitRepository from '@/repositories/master/kelompok-rs-repository';
import { StatusCodes } from 'http-status-codes';

export const createKelompokRumahSakitService = async (
  payload: CreateKelompokRumahSakitModel
): Promise<HTTPResponse<any>> => {
  const isExists = await kelompokRumahSakitRepository.isKelompokRumahSakitExists({
    nama: payload.nama
  });
  if (isExists) {
    throw new HTTPException(
      StatusCodes.CONFLICT,
      'Kelompok Rumah Sakit with this nama already exists'
    );
  }

  // Generate new kode
  const lastKelompokRumahSakit = await kelompokRumahSakitRepository.findLastKelompokRumahSakit();
  let newKode = '001';

  if (lastKelompokRumahSakit && !isNaN(parseInt(lastKelompokRumahSakit.kode, 10))) {
    const lastKodeInt = parseInt(lastKelompokRumahSakit.kode, 10);
    newKode = (lastKodeInt + 1).toString().padStart(3, '0');
  }

  const dataToCreate = {
    ...payload,
    kode: newKode
  };

  const kelompokRumahSakit =
    await kelompokRumahSakitRepository.createKelompokRumahSakit(dataToCreate);
  return new HTTPResponse()
    .withStatus(StatusCodes.CREATED)
    .withMessage('Kelompok Rumah Sakit created successfully')
    .withData(kelompokRumahSakit);
};

export const getKelompokRumahSakitByKodeService = async (
  kode: string
): Promise<HTTPResponse<any>> => {
  const kelompokRumahSakit = await kelompokRumahSakitRepository.findKelompokRumahSakitByKode(kode);
  if (!kelompokRumahSakit) {
    throw new HTTPException(StatusCodes.NOT_FOUND, 'Kelompok Rumah Sakit not found');
  }
  return new HTTPResponse()
    .withStatus(StatusCodes.OK)
    .withMessage('Kelompok Rumah Sakit retrieved successfully')
    .withData(kelompokRumahSakit);
};

export const getAllKelompokRumahSakitService = async (
  query: PaginationQuery
): Promise<HTTPResponse<any>> => {
  const { page, per_page } = query;
  const { kelompokRumahSakit, total } =
    await kelompokRumahSakitRepository.findAllKelompokRumahSakit(page, per_page);

  const response = new HTTPResponse()
    .withStatus(StatusCodes.OK)
    .withMessage('Kelompok Rumah Sakit list retrieved successfully')
    .withData(kelompokRumahSakit);

  if (page && per_page) {
    response.withPagination(total, page, per_page);
  }

  return response;
};

export const updateKelompokRumahSakitService = async (
  kode: string,
  payload: UpdateKelompokRumahSakitModel
): Promise<HTTPResponse<any>> => {
  const existingKelompokRumahSakit =
    await kelompokRumahSakitRepository.findKelompokRumahSakitByKode(kode);
  if (!existingKelompokRumahSakit) {
    throw new HTTPException(StatusCodes.NOT_FOUND, 'Kelompok Rumah Sakit not found');
  }

  if (payload.nama) {
    const isNameTaken = await kelompokRumahSakitRepository.isKelompokRumahSakitExists({
      nama: payload.nama
    });
    if (isNameTaken && existingKelompokRumahSakit.nama !== payload.nama) {
      throw new HTTPException(StatusCodes.CONFLICT, 'Kelompok Rumah Sakit name already taken');
    }
  }

  const kelompokRumahSakit = await kelompokRumahSakitRepository.updateKelompokRumahSakit(
    kode,
    payload
  );
  return new HTTPResponse()
    .withStatus(StatusCodes.OK)
    .withMessage('Kelompok Rumah Sakit updated successfully')
    .withData(kelompokRumahSakit);
};

export const deleteKelompokRumahSakitService = async (kode: string): Promise<HTTPResponse<any>> => {
  const existingKelompokRumahSakit =
    await kelompokRumahSakitRepository.findKelompokRumahSakitByKode(kode);
  if (!existingKelompokRumahSakit) {
    throw new HTTPException(StatusCodes.NOT_FOUND, 'Kelompok Rumah Sakit not found');
  }
  await kelompokRumahSakitRepository.deleteKelompokRumahSakit(kode);
  return new HTTPResponse()
    .withStatus(StatusCodes.OK)
    .withMessage('Kelompok Rumah Sakit deleted successfully');
};
