import { HTTPException } from '@/exceptions/http-exception';
import { HTTPResponse } from '@/libs/http';
import {
  CreateKecamatanModel,
  UpdateKecamatanModel,
  PaginationQuery
} from '@/models/http/master/kecamatan-model';
import * as kecamatanRepository from '@/repositories/master/kecamatan-repository';
import * as wilayahRepository from '@/repositories/master/wilayah-repository';
import { StatusCodes } from 'http-status-codes';

export const createKecamatanService = async (
  payload: CreateKecamatanModel
): Promise<HTTPResponse<any>> => {
  const isExists = await kecamatanRepository.isKecamatanExists({ nama: payload.nama });
  if (isExists) {
    throw new HTTPException(StatusCodes.CONFLICT, 'Kecamatan with this nama already exists');
  }

  const isWilayahExists = await wilayahRepository.isWilayahExists({ kode: payload.kode_wilayah });
  if (!isWilayahExists) {
    throw new HTTPException(StatusCodes.BAD_REQUEST, 'Wilayah with this kode didnt exists');
  }

  // Generate new kode
  const lastKecamatan = await kecamatanRepository.findLastKecamatan();
  let newKode = '001';

  if (lastKecamatan && !isNaN(parseInt(lastKecamatan.kode, 10))) {
    const lastKodeInt = parseInt(lastKecamatan.kode, 10);
    newKode = (lastKodeInt + 1).toString().padStart(3, '0');
  }

  const dataToCreate = {
    ...payload,
    kode: newKode
  };

  const kecamatan = await kecamatanRepository.createKecamatan(dataToCreate);
  return new HTTPResponse()
    .withStatus(StatusCodes.CREATED)
    .withMessage('Kecamatan created successfully')
    .withData(kecamatan);
};

export const getKecamatanByKodeService = async (kode: string): Promise<HTTPResponse<any>> => {
  const kecamatan = await kecamatanRepository.findKecamatanByKode(kode);
  if (!kecamatan) {
    throw new HTTPException(StatusCodes.NOT_FOUND, 'Kecamatan not found');
  }
  return new HTTPResponse()
    .withStatus(StatusCodes.OK)
    .withMessage('Kecamatan retrieved successfully')
    .withData(kecamatan);
};

export const getAllKecamatanService = async (
  query: PaginationQuery
): Promise<HTTPResponse<any>> => {
  const { page, per_page } = query;
  const { kecamatan, total } = await kecamatanRepository.findAllKecamatan(page, per_page);

  const response = new HTTPResponse()
    .withStatus(StatusCodes.OK)
    .withMessage('Kecamatan list retrieved successfully')
    .withData(kecamatan);

  if (page && per_page) {
    response.withPagination(total, page, per_page);
  }

  return response;
};

export const updateKecamatanService = async (
  kode: string,
  payload: UpdateKecamatanModel
): Promise<HTTPResponse<any>> => {
  const existingKecamatan = await kecamatanRepository.findKecamatanByKode(kode);
  if (!existingKecamatan) {
    throw new HTTPException(StatusCodes.NOT_FOUND, 'Kecamatan not found');
  }

  if (payload.kode_wilayah) {
    const isWilayahExists = await wilayahRepository.isWilayahExists({ kode: payload.kode_wilayah });
    if (!isWilayahExists) {
      throw new HTTPException(StatusCodes.BAD_REQUEST, 'Wilayah with this kode didnt exists');
    }
  }

  if (payload.nama) {
    const isNameTaken = await kecamatanRepository.isKecamatanExists({
      nama: payload.nama
    });
    if (isNameTaken && existingKecamatan.nama !== payload.nama) {
      throw new HTTPException(StatusCodes.CONFLICT, 'Kecamatan name already taken');
    }
  }

  const kecamatan = await kecamatanRepository.updateKecamatan(kode, payload);
  return new HTTPResponse()
    .withStatus(StatusCodes.OK)
    .withMessage('Kecamatan updated successfully')
    .withData(kecamatan);
};

export const deleteKecamatanService = async (kode: string): Promise<HTTPResponse<any>> => {
  const existingKecamatan = await kecamatanRepository.findKecamatanByKode(kode);
  if (!existingKecamatan) {
    throw new HTTPException(StatusCodes.NOT_FOUND, 'Kecamatan not found');
  }
  await kecamatanRepository.deleteKecamatan(kode);
  return new HTTPResponse()
    .withStatus(StatusCodes.OK)
    .withMessage('Kecamatan deleted successfully');
};
