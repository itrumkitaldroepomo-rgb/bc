import { HTTPException } from '@/exceptions/http-exception';
import { HTTPResponse } from '@/libs/http';
import {
  CreateJabatanModel,
  UpdateJabatanModel,
  PaginationQuery
} from '@/models/http/master/jabatan-model';
import * as jabatanRepository from '@/repositories/master/jabatan-repository';
import { StatusCodes } from 'http-status-codes';

export const createJabatanService = async (
  payload: CreateJabatanModel
): Promise<HTTPResponse<any>> => {
  const isExists = await jabatanRepository.isJabatanExists({ nama: payload.nama });
  if (isExists) {
    throw new HTTPException(StatusCodes.CONFLICT, 'Jabatan with this nama already exists');
  }

  // Generate new kode
  const lastJabatan = await jabatanRepository.findLastJabatan();
  let newKode = '001';

  if (lastJabatan && !isNaN(parseInt(lastJabatan.kode, 10))) {
    const lastKodeInt = parseInt(lastJabatan.kode, 10);
    newKode = (lastKodeInt + 1).toString().padStart(3, '0');
  }

  const dataToCreate = {
    ...payload,
    kode: newKode
  };

  const jabatan = await jabatanRepository.createJabatan(dataToCreate);
  return new HTTPResponse()
    .withStatus(StatusCodes.CREATED)
    .withMessage('Jabatan created successfully')
    .withData(jabatan);
};

export const getJabatanByKodeService = async (kode: string): Promise<HTTPResponse<any>> => {
  const jabatan = await jabatanRepository.findJabatanByKode(kode);
  if (!jabatan) {
    throw new HTTPException(StatusCodes.NOT_FOUND, 'Jabatan not found');
  }
  return new HTTPResponse()
    .withStatus(StatusCodes.OK)
    .withMessage('Jabatan retrieved successfully')
    .withData(jabatan);
};

export const getAllJabatanService = async (query: PaginationQuery): Promise<HTTPResponse<any>> => {
  const { page, per_page } = query;
  const { jabatan, total } = await jabatanRepository.findAllJabatan(page, per_page);

  const response = new HTTPResponse()
    .withStatus(StatusCodes.OK)
    .withMessage('Jabatan list retrieved successfully')
    .withData(jabatan);

  if (page && per_page) {
    response.withPagination(total, page, per_page);
  }

  return response;
};

export const updateJabatanService = async (
  kode: string,
  payload: UpdateJabatanModel
): Promise<HTTPResponse<any>> => {
  const existingJabatan = await jabatanRepository.findJabatanByKode(kode);
  if (!existingJabatan) {
    throw new HTTPException(StatusCodes.NOT_FOUND, 'Jabatan not found');
  }

  if (payload.nama) {
    const isNameTaken = await jabatanRepository.isJabatanExists({ nama: payload.nama });
    if (isNameTaken && existingJabatan.nama !== payload.nama) {
      throw new HTTPException(StatusCodes.CONFLICT, 'Jabatan name already taken');
    }
  }

  const jabatan = await jabatanRepository.updateJabatan(kode, payload);
  return new HTTPResponse()
    .withStatus(StatusCodes.OK)
    .withMessage('Jabatan updated successfully')
    .withData(jabatan);
};

export const deleteJabatanService = async (kode: string): Promise<HTTPResponse<any>> => {
  const existingJabatan = await jabatanRepository.findJabatanByKode(kode);
  if (!existingJabatan) {
    throw new HTTPException(StatusCodes.NOT_FOUND, 'Jabatan not found');
  }
  await jabatanRepository.deleteJabatan(kode);
  return new HTTPResponse().withStatus(StatusCodes.OK).withMessage('Jabatan deleted successfully');
};
