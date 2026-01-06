import { HTTPException } from '@/exceptions/http-exception';
import { HTTPResponse } from '@/libs/http';
import {
  CreateCabangModel,
  UpdateCabangModel,
  PaginationQuery
} from '@/models/http/master/cabang-model';
import * as cabangRepository from '@/repositories/master/cabang-repository';
import { StatusCodes } from 'http-status-codes';

export const createCabangService = async (
  payload: CreateCabangModel
): Promise<HTTPResponse<any>> => {
  const isExists = await cabangRepository.isCabangExists({ nama: payload.nama });
  if (isExists) {
    throw new HTTPException(StatusCodes.CONFLICT, 'Cabang with this nama already exists');
  }

  // Generate new kode
  const lastCabang = await cabangRepository.findLastCabang();
  let newKode = '001';

  if (lastCabang && !isNaN(parseInt(lastCabang.kode, 10))) {
    const lastKodeInt = parseInt(lastCabang.kode, 10);
    newKode = (lastKodeInt + 1).toString().padStart(3, '0');
  }

  const dataToCreate = {
    ...payload,
    kode: newKode
  };

  const cabang = await cabangRepository.createCabang(dataToCreate);
  return new HTTPResponse()
    .withStatus(StatusCodes.CREATED)
    .withMessage('Cabang created successfully')
    .withData(cabang);
};

export const getCabangByKodeService = async (kode: string): Promise<HTTPResponse<any>> => {
  const cabang = await cabangRepository.findCabangByKode(kode);
  if (!cabang) {
    throw new HTTPException(StatusCodes.NOT_FOUND, 'Cabang not found');
  }
  return new HTTPResponse()
    .withStatus(StatusCodes.OK)
    .withMessage('Cabang retrieved successfully')
    .withData(cabang);
};

export const getAllCabangService = async (query: PaginationQuery): Promise<HTTPResponse<any>> => {
  const { page, per_page } = query;
  const { cabang, total } = await cabangRepository.findAllCabang(page ?? 1, per_page ?? 10);

  return new HTTPResponse()
    .withStatus(StatusCodes.OK)
    .withMessage('Cabang list retrieved successfully')
    .withData(cabang)
    .withPagination(total, page ?? 1, per_page ?? 10);
};

export const updateCabangService = async (
  kode: string,
  payload: UpdateCabangModel
): Promise<HTTPResponse<any>> => {
  const existingCabang = await cabangRepository.findCabangByKode(kode);
  if (!existingCabang) {
    throw new HTTPException(StatusCodes.NOT_FOUND, 'Cabang not found');
  }

  if (payload.nama) {
    const isNameTaken = await cabangRepository.isCabangExists({ nama: payload.nama });
    if (isNameTaken && existingCabang.nama !== payload.nama) {
      throw new HTTPException(StatusCodes.CONFLICT, 'Cabang name already taken');
    }
  }

  if (!payload.alamat_2) {
    payload.alamat_2 = null;
  }

  const cabang = await cabangRepository.updateCabang(kode, payload);
  return new HTTPResponse()
    .withStatus(StatusCodes.OK)
    .withMessage('Cabang updated successfully')
    .withData(cabang);
};

export const deleteCabangService = async (kode: string): Promise<HTTPResponse<any>> => {
  const existingCabang = await cabangRepository.findCabangByKode(kode);
  if (!existingCabang) {
    throw new HTTPException(StatusCodes.NOT_FOUND, 'Cabang not found');
  }
  await cabangRepository.deleteCabang(kode);
  return new HTTPResponse().withStatus(StatusCodes.OK).withMessage('Cabang deleted successfully');
};
