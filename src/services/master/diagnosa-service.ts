import { HTTPException } from '@/exceptions/http-exception';
import { HTTPResponse } from '@/libs/http';
import {
  CreateDiagnosaModel,
  UpdateDiagnosaModel,
  PaginationQuery
} from '@/models/http/master/diagnosa-model';
import * as diagnosaRepository from '@/repositories/master/diagnosa-repository';
import { StatusCodes } from 'http-status-codes';

export const createDiagnosaService = async (
  payload: CreateDiagnosaModel
): Promise<HTTPResponse<any>> => {
  const isExists = await diagnosaRepository.isDiagnosaExists({ nama: payload.nama });
  if (isExists) {
    throw new HTTPException(StatusCodes.CONFLICT, 'Diagnosa with this nama already exists');
  }

  // Generate new kode
  const lastDiagnosa = await diagnosaRepository.findLastDiagnosa();
  let newKode = '001';

  if (lastDiagnosa && !isNaN(parseInt(lastDiagnosa.kode, 10))) {
    const lastKodeInt = parseInt(lastDiagnosa.kode, 10);
    newKode = (lastKodeInt + 1).toString().padStart(3, '0');
  }

  const dataToCreate = {
    ...payload,
    kode: newKode
  };

  const diagnosa = await diagnosaRepository.createDiagnosa(dataToCreate);
  return new HTTPResponse()
    .withStatus(StatusCodes.CREATED)
    .withMessage('Diagnosa created successfully')
    .withData(diagnosa);
};

export const getDiagnosaByKodeService = async (kode: string): Promise<HTTPResponse<any>> => {
  const diagnosa = await diagnosaRepository.findDiagnosaByKode(kode);
  if (!diagnosa) {
    throw new HTTPException(StatusCodes.NOT_FOUND, 'Diagnosa not found');
  }
  return new HTTPResponse()
    .withStatus(StatusCodes.OK)
    .withMessage('Diagnosa retrieved successfully')
    .withData(diagnosa);
};

export const getAllDiagnosaService = async (query: PaginationQuery): Promise<HTTPResponse<any>> => {
  const { page, per_page } = query;
  const { diagnosa, total } = await diagnosaRepository.findAllDiagnosa(page, per_page);

  const response = new HTTPResponse()
    .withStatus(StatusCodes.OK)
    .withMessage('Diagnosa list retrieved successfully')
    .withData(diagnosa);

  if (page && per_page) {
    response.withPagination(total, page, per_page);
  }

  return response;
};

export const updateDiagnosaService = async (
  kode: string,
  payload: UpdateDiagnosaModel
): Promise<HTTPResponse<any>> => {
  const existingDiagnosa = await diagnosaRepository.findDiagnosaByKode(kode);
  if (!existingDiagnosa) {
    throw new HTTPException(StatusCodes.NOT_FOUND, 'Diagnosa not found');
  }

  if (payload.nama) {
    const isNameTaken = await diagnosaRepository.isDiagnosaExists({ nama: payload.nama });
    if (isNameTaken && existingDiagnosa.nama !== payload.nama) {
      throw new HTTPException(StatusCodes.CONFLICT, 'Diagnosa name already taken');
    }
  }

  const diagnosa = await diagnosaRepository.updateDiagnosa(kode, payload);
  return new HTTPResponse()
    .withStatus(StatusCodes.OK)
    .withMessage('Diagnosa updated successfully')
    .withData(diagnosa);
};

export const deleteDiagnosaService = async (kode: string): Promise<HTTPResponse<any>> => {
  const existingDiagnosa = await diagnosaRepository.findDiagnosaByKode(kode);
  if (!existingDiagnosa) {
    throw new HTTPException(StatusCodes.NOT_FOUND, 'Diagnosa not found');
  }
  await diagnosaRepository.deleteDiagnosa(kode);
  return new HTTPResponse().withStatus(StatusCodes.OK).withMessage('Diagnosa deleted successfully');
};
