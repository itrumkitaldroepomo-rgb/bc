import { HTTPException } from '@/exceptions/http-exception';
import { HTTPResponse } from '@/libs/http';
import {
  CreateMobilUnitModel,
  UpdateMobilUnitModel,
  PaginationQuery
} from '@/models/http/master/mobil-unit-model';
import * as mobilUnitRepository from '@/repositories/master/mobil-unit-repository';
import { StatusCodes } from 'http-status-codes';

export const createMobilUnitService = async (
  payload: CreateMobilUnitModel
): Promise<HTTPResponse<any>> => {
  const isExists = await mobilUnitRepository.isMobilUnitExists({ no_polisi: payload.no_polisi });
  if (isExists) {
    throw new HTTPException(StatusCodes.CONFLICT, 'Mobil Unit with this no_polisi already exists');
  }

  // Generate new kode
  const lastMobilUnit = await mobilUnitRepository.findLastMobilUnit();
  let newKode = '001';

  if (lastMobilUnit && !isNaN(parseInt(lastMobilUnit.kode, 10))) {
    const lastKodeInt = parseInt(lastMobilUnit.kode, 10);
    newKode = (lastKodeInt + 1).toString().padStart(3, '0');
  }

  const dataToCreate = {
    ...payload,
    kode: newKode
  };

  const mobilUnit = await mobilUnitRepository.createMobilUnit(dataToCreate);
  return new HTTPResponse()
    .withStatus(StatusCodes.CREATED)
    .withMessage('Mobil Unit created successfully')
    .withData(mobilUnit);
};

export const getMobilUnitByKodeService = async (kode: string): Promise<HTTPResponse<any>> => {
  const mobilUnit = await mobilUnitRepository.findMobilUnitByKode(kode);
  if (!mobilUnit) {
    throw new HTTPException(StatusCodes.NOT_FOUND, 'Mobil Unit not found');
  }
  return new HTTPResponse()
    .withStatus(StatusCodes.OK)
    .withMessage('Mobil Unit retrieved successfully')
    .withData(mobilUnit);
};

export const getAllMobilUnitService = async (
  query: PaginationQuery
): Promise<HTTPResponse<any>> => {
  const { page, per_page } = query;
  const { mobilUnit, total } = await mobilUnitRepository.findAllMobilUnit(page, per_page);

  const response = new HTTPResponse()
    .withStatus(StatusCodes.OK)
    .withMessage('Mobil Unit list retrieved successfully')
    .withData(mobilUnit);

  if (page && per_page) {
    response.withPagination(total, page, per_page);
  }

  return response;
};

export const updateMobilUnitService = async (
  kode: string,
  payload: UpdateMobilUnitModel
): Promise<HTTPResponse<any>> => {
  const existingMobilUnit = await mobilUnitRepository.findMobilUnitByKode(kode);
  if (!existingMobilUnit) {
    throw new HTTPException(StatusCodes.NOT_FOUND, 'Mobil Unit not found');
  }

  if (payload.no_polisi) {
    const isNoPolisiTaken = await mobilUnitRepository.isMobilUnitExists({
      no_polisi: payload.no_polisi
    });
    if (isNoPolisiTaken && existingMobilUnit.no_polisi !== payload.no_polisi) {
      throw new HTTPException(StatusCodes.CONFLICT, 'Mobil Unit no_polisi already taken');
    }
  }

  const mobilUnit = await mobilUnitRepository.updateMobilUnit(kode, payload);
  return new HTTPResponse()
    .withStatus(StatusCodes.OK)
    .withMessage('Mobil Unit updated successfully')
    .withData(mobilUnit);
};

export const deleteMobilUnitService = async (kode: string): Promise<HTTPResponse<any>> => {
  const existingMobilUnit = await mobilUnitRepository.findMobilUnitByKode(kode);
  if (!existingMobilUnit) {
    throw new HTTPException(StatusCodes.NOT_FOUND, 'Mobil Unit not found');
  }
  await mobilUnitRepository.deleteMobilUnit(kode);
  return new HTTPResponse()
    .withStatus(StatusCodes.OK)
    .withMessage('Mobil Unit deleted successfully');
};
