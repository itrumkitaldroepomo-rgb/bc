import { HTTPException } from '@/exceptions/http-exception';
import { HTTPResponse } from '@/libs/http';
import {
  CreateReagenSerologiModel,
  UpdateReagenSerologiModel,
  PaginationQuery
} from '@/models/http/master/reagen-serologi-model';
import * as reagenSerologiRepository from '@/repositories/master/reagen-serologi-repository';
import { StatusCodes } from 'http-status-codes';

export const createReagenSerologiService = async (
  payload: CreateReagenSerologiModel
): Promise<HTTPResponse<any>> => {
  const isExists = await reagenSerologiRepository.isReagenSerologiExists({ nama: payload.nama });
  if (isExists) {
    throw new HTTPException(StatusCodes.CONFLICT, 'Reagen Serologi with this nama already exists');
  }

  // Generate new kode
  const lastReagenSerologi = await reagenSerologiRepository.findLastReagenSerologi();
  let newKode = '001';

  if (lastReagenSerologi && !isNaN(parseInt(lastReagenSerologi.kode, 10))) {
    const lastKodeInt = parseInt(lastReagenSerologi.kode, 10);
    newKode = (lastKodeInt + 1).toString().padStart(3, '0');
  }

  const dataToCreate = {
    ...payload,
    kode: newKode
  };

  const reagenSerologi = await reagenSerologiRepository.createReagenSerologi(dataToCreate);
  return new HTTPResponse()
    .withStatus(StatusCodes.CREATED)
    .withMessage('Reagen Serologi created successfully')
    .withData(reagenSerologi);
};

export const getReagenSerologiByKodeService = async (kode: string): Promise<HTTPResponse<any>> => {
  const reagenSerologi = await reagenSerologiRepository.findReagenSerologiByKode(kode);
  if (!reagenSerologi) {
    throw new HTTPException(StatusCodes.NOT_FOUND, 'Reagen Serologi not found');
  }
  return new HTTPResponse()
    .withStatus(StatusCodes.OK)
    .withMessage('Reagen Serologi retrieved successfully')
    .withData(reagenSerologi);
};

export const getAllReagenSerologiService = async (
  query: PaginationQuery
): Promise<HTTPResponse<any>> => {
  const { page, per_page } = query;
  const { reagenSerologi, total } = await reagenSerologiRepository.findAllReagenSerologi(
    page,
    per_page
  );

  const response = new HTTPResponse()
    .withStatus(StatusCodes.OK)
    .withMessage('Reagen Serologi list retrieved successfully')
    .withData(reagenSerologi);

  if (page && per_page) {
    response.withPagination(total, page, per_page);
  }

  return response;
};

export const updateReagenSerologiService = async (
  kode: string,
  payload: UpdateReagenSerologiModel
): Promise<HTTPResponse<any>> => {
  const existingReagenSerologi = await reagenSerologiRepository.findReagenSerologiByKode(kode);
  if (!existingReagenSerologi) {
    throw new HTTPException(StatusCodes.NOT_FOUND, 'Reagen Serologi not found');
  }

  if (payload.nama) {
    const isNameTaken = await reagenSerologiRepository.isReagenSerologiExists({
      nama: payload.nama
    });
    if (isNameTaken && existingReagenSerologi.nama !== payload.nama) {
      throw new HTTPException(StatusCodes.CONFLICT, 'Reagen Serologi name already taken');
    }
  }

  const reagenSerologi = await reagenSerologiRepository.updateReagenSerologi(kode, payload);
  return new HTTPResponse()
    .withStatus(StatusCodes.OK)
    .withMessage('Reagen Serologi updated successfully')
    .withData(reagenSerologi);
};

export const deleteReagenSerologiService = async (kode: string): Promise<HTTPResponse<any>> => {
  const existingReagenSerologi = await reagenSerologiRepository.findReagenSerologiByKode(kode);
  if (!existingReagenSerologi) {
    throw new HTTPException(StatusCodes.NOT_FOUND, 'Reagen Serologi not found');
  }
  await reagenSerologiRepository.deleteReagenSerologi(kode);
  return new HTTPResponse()
    .withStatus(StatusCodes.OK)
    .withMessage('Reagen Serologi deleted successfully');
};
