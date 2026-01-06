import { HTTPException } from '@/exceptions/http-exception';
import { HTTPResponse } from '@/libs/http';
import {
  CreateMetodeSerologiModel,
  UpdateMetodeSerologiModel,
  PaginationQuery
} from '@/models/http/master/metode-serologi-model';
import * as metodeSerologiRepository from '@/repositories/master/metode-serologi-repository';
import { StatusCodes } from 'http-status-codes';

export const createMetodeSerologiService = async (
  payload: CreateMetodeSerologiModel
): Promise<HTTPResponse<any>> => {
  const isExists = await metodeSerologiRepository.isMetodeSerologiExists({ nama: payload.nama });
  if (isExists) {
    throw new HTTPException(StatusCodes.CONFLICT, 'Metode Serologi with this nama already exists');
  }

  // Generate new kode
  const lastMetodeSerologi = await metodeSerologiRepository.findLastMetodeSerologi();
  let newKode = '001';

  if (lastMetodeSerologi && !isNaN(parseInt(lastMetodeSerologi.kode, 10))) {
    const lastKodeInt = parseInt(lastMetodeSerologi.kode, 10);
    newKode = (lastKodeInt + 1).toString().padStart(3, '0');
  }

  const dataToCreate = {
    ...payload,
    kode: newKode
  };

  const metodeSerologi = await metodeSerologiRepository.createMetodeSerologi(dataToCreate);
  return new HTTPResponse()
    .withStatus(StatusCodes.CREATED)
    .withMessage('Metode Serologi created successfully')
    .withData(metodeSerologi);
};

export const getMetodeSerologiByKodeService = async (kode: string): Promise<HTTPResponse<any>> => {
  const metodeSerologi = await metodeSerologiRepository.findMetodeSerologiByKode(kode);
  if (!metodeSerologi) {
    throw new HTTPException(StatusCodes.NOT_FOUND, 'Metode Serologi not found');
  }
  return new HTTPResponse()
    .withStatus(StatusCodes.OK)
    .withMessage('Metode Serologi retrieved successfully')
    .withData(metodeSerologi);
};

export const getAllMetodeSerologiService = async (
  query: PaginationQuery
): Promise<HTTPResponse<any>> => {
  const { page, per_page } = query;
  const { metodeSerologi, total } = await metodeSerologiRepository.findAllMetodeSerologi(
    page,
    per_page
  );

  const response = new HTTPResponse()
    .withStatus(StatusCodes.OK)
    .withMessage('Metode Serologi list retrieved successfully')
    .withData(metodeSerologi);

  if (page && per_page) {
    response.withPagination(total, page, per_page);
  }

  return response;
};

export const updateMetodeSerologiService = async (
  kode: string,
  payload: UpdateMetodeSerologiModel
): Promise<HTTPResponse<any>> => {
  const existingMetodeSerologi = await metodeSerologiRepository.findMetodeSerologiByKode(kode);
  if (!existingMetodeSerologi) {
    throw new HTTPException(StatusCodes.NOT_FOUND, 'Metode Serologi not found');
  }

  if (payload.nama) {
    const isNameTaken = await metodeSerologiRepository.isMetodeSerologiExists({
      nama: payload.nama
    });
    if (isNameTaken && existingMetodeSerologi.nama !== payload.nama) {
      throw new HTTPException(StatusCodes.CONFLICT, 'Metode Serologi name already taken');
    }
  }

  const metodeSerologi = await metodeSerologiRepository.updateMetodeSerologi(kode, payload);
  return new HTTPResponse()
    .withStatus(StatusCodes.OK)
    .withMessage('Metode Serologi updated successfully')
    .withData(metodeSerologi);
};

export const deleteMetodeSerologiService = async (kode: string): Promise<HTTPResponse<any>> => {
  const existingMetodeSerologi = await metodeSerologiRepository.findMetodeSerologiByKode(kode);
  if (!existingMetodeSerologi) {
    throw new HTTPException(StatusCodes.NOT_FOUND, 'Metode Serologi not found');
  }
  await metodeSerologiRepository.deleteMetodeSerologi(kode);
  return new HTTPResponse()
    .withStatus(StatusCodes.OK)
    .withMessage('Metode Serologi deleted successfully');
};
