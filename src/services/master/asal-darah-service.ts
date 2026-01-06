import { HTTPException } from '@/exceptions/http-exception';
import { HTTPResponse } from '@/libs/http';
import {
  CreateAsalDarahModel,
  UpdateAsalDarahModel,
  PaginationQuery
} from '@/models/http/master/asal-darah-model';
import * as asaldarahRepository from '@/repositories/master/asal-darah-repository';
import { StatusCodes } from 'http-status-codes';

export const createAsalDarahService = async (
  payload: CreateAsalDarahModel
): Promise<HTTPResponse<any>> => {
  const isExists = await asaldarahRepository.isAsalDarahExists({ nama: payload.nama });
  if (isExists) {
    throw new HTTPException(StatusCodes.CONFLICT, 'Asal darah with this nama already exists');
  }

  const lastAsalDarah = await asaldarahRepository.findLastAsalDarah();
  let newKode = '001';

  if (lastAsalDarah && !isNaN(parseInt(lastAsalDarah.kode, 10))) {
    const lastKodeInt = parseInt(lastAsalDarah.kode, 10);
    newKode = (lastKodeInt + 1).toString().padStart(3, '0');
  }

  const dataToCreate = {
    ...payload,
    kode: newKode
  };

  const asaldarah = await asaldarahRepository.createAsalDarah(dataToCreate);
  return new HTTPResponse()
    .withStatus(StatusCodes.CREATED)
    .withMessage('Asal darah created successfully')
    .withData(asaldarah);
};

export const getAsalDarahByKodeService = async (kode: string): Promise<HTTPResponse<any>> => {
  const asaldarah = await asaldarahRepository.findAsalDarahByKode(kode);
  if (!asaldarah) {
    throw new HTTPException(StatusCodes.NOT_FOUND, 'Asal darah not found');
  }
  return new HTTPResponse()
    .withStatus(StatusCodes.OK)
    .withMessage('Asal darah retrieved successfully')
    .withData(asaldarah);
};

export const getAllAsalDarahService = async (
  query: PaginationQuery
): Promise<HTTPResponse<any>> => {
  const { page, per_page } = query;
  const { asaldarah, total } = await asaldarahRepository.findAllAsalDarah(
    page ?? 1,
    per_page ?? 10
  );

  return new HTTPResponse()
    .withStatus(StatusCodes.OK)
    .withMessage('Asal darah list retrieved successfully')
    .withData(asaldarah)
    .withPagination(total, page ?? 1, per_page ?? 10);
};

export const updateAsalDarahService = async (
  kode: string,
  payload: UpdateAsalDarahModel
): Promise<HTTPResponse<any>> => {
  const existingAsalDarah = await asaldarahRepository.findAsalDarahByKode(kode);
  if (!existingAsalDarah) {
    throw new HTTPException(StatusCodes.NOT_FOUND, 'Asal darah not found');
  }

  if (payload.nama) {
    const isNameTaken = await asaldarahRepository.isAsalDarahExists({ nama: payload.nama });
    if (isNameTaken && existingAsalDarah.nama !== payload.nama) {
      throw new HTTPException(StatusCodes.CONFLICT, 'Asal darah name already taken');
    }
  }

  if (!payload.alamat_2) {
    payload.alamat_2 = null;
  }

  const asaldarah = await asaldarahRepository.updateAsalDarah(kode, payload);
  return new HTTPResponse()
    .withStatus(StatusCodes.OK)
    .withMessage('Asal darah updated successfully')
    .withData(asaldarah);
};

export const deleteAsalDarahService = async (kode: string): Promise<HTTPResponse<any>> => {
  const existingAsalDarah = await asaldarahRepository.findAsalDarahByKode(kode);
  if (!existingAsalDarah) {
    throw new HTTPException(StatusCodes.NOT_FOUND, 'Asal darah not found');
  }
  await asaldarahRepository.deleteAsalDarah(kode);
  return new HTTPResponse()
    .withStatus(StatusCodes.OK)
    .withMessage('Asal darah deleted successfully');
};
