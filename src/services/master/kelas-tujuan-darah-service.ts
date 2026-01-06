import { HTTPException } from '@/exceptions/http-exception';
import { HTTPResponse } from '@/libs/http';
import {
  CreateKelasTujuanDarahModel,
  UpdateKelasTujuanDarahModel,
  PaginationQuery
} from '@/models/http/master/kelas-tujuan-darah-model';
import * as kelasTujuanDarahRepository from '@/repositories/master/kelas-tujuan-darah-repository';
import { StatusCodes } from 'http-status-codes';

export const createKelasTujuanDarahService = async (
  payload: CreateKelasTujuanDarahModel
): Promise<HTTPResponse<any>> => {
  const isExists = await kelasTujuanDarahRepository.isKelasTujuanDarahExists({
    nama: payload.nama
  });
  if (isExists) {
    throw new HTTPException(StatusCodes.CONFLICT, 'Jenis Biaya with this nama already exists');
  }

  // Generate new kode
  const lastKelasTujuanDarah = await kelasTujuanDarahRepository.findLastKelasTujuanDarah();
  let newKode = '001';

  if (lastKelasTujuanDarah && !isNaN(parseInt(lastKelasTujuanDarah.kode, 10))) {
    const lastKodeInt = parseInt(lastKelasTujuanDarah.kode, 10);
    newKode = (lastKodeInt + 1).toString().padStart(3, '0');
  }

  const dataToCreate = {
    ...payload,
    kode: newKode
  };

  const kelasTujuanDarah = await kelasTujuanDarahRepository.createKelasTujuanDarah(dataToCreate);
  return new HTTPResponse()
    .withStatus(StatusCodes.CREATED)
    .withMessage('Jenis Biaya created successfully')
    .withData(kelasTujuanDarah);
};

export const getKelasTujuanDarahByKodeService = async (
  kode: string
): Promise<HTTPResponse<any>> => {
  const kelasTujuanDarah = await kelasTujuanDarahRepository.findKelasTujuanDarahByKode(kode);
  if (!kelasTujuanDarah) {
    throw new HTTPException(StatusCodes.NOT_FOUND, 'Jenis Biaya not found');
  }
  return new HTTPResponse()
    .withStatus(StatusCodes.OK)
    .withMessage('Jenis Biaya retrieved successfully')
    .withData(kelasTujuanDarah);
};

export const getAllKelasTujuanDarahService = async (
  query: PaginationQuery
): Promise<HTTPResponse<any>> => {
  const { page, per_page } = query;
  const { kelasTujuanDarah, total } = await kelasTujuanDarahRepository.findAllKelasTujuanDarah(
    page,
    per_page
  );

  const response = new HTTPResponse()
    .withStatus(StatusCodes.OK)
    .withMessage('Jenis Biaya list retrieved successfully')
    .withData(kelasTujuanDarah);

  if (page && per_page) {
    response.withPagination(total, page, per_page);
  }

  return response;
};

export const updateKelasTujuanDarahService = async (
  kode: string,
  payload: UpdateKelasTujuanDarahModel
): Promise<HTTPResponse<any>> => {
  const existingKelasTujuanDarah =
    await kelasTujuanDarahRepository.findKelasTujuanDarahByKode(kode);
  if (!existingKelasTujuanDarah) {
    throw new HTTPException(StatusCodes.NOT_FOUND, 'Jenis Biaya not found');
  }

  if (payload.nama) {
    const isNameTaken = await kelasTujuanDarahRepository.isKelasTujuanDarahExists({
      nama: payload.nama
    });
    if (isNameTaken && existingKelasTujuanDarah.nama !== payload.nama) {
      throw new HTTPException(StatusCodes.CONFLICT, 'Jenis Biaya name already taken');
    }
  }

  const kelasTujuanDarah = await kelasTujuanDarahRepository.updateKelasTujuanDarah(kode, payload);
  return new HTTPResponse()
    .withStatus(StatusCodes.OK)
    .withMessage('Jenis Biaya updated successfully')
    .withData(kelasTujuanDarah);
};

export const deleteKelasTujuanDarahService = async (kode: string): Promise<HTTPResponse<any>> => {
  const existingKelasTujuanDarah =
    await kelasTujuanDarahRepository.findKelasTujuanDarahByKode(kode);
  if (!existingKelasTujuanDarah) {
    throw new HTTPException(StatusCodes.NOT_FOUND, 'Jenis Biaya not found');
  }
  await kelasTujuanDarahRepository.deleteKelasTujuanDarah(kode);
  return new HTTPResponse()
    .withStatus(StatusCodes.OK)
    .withMessage('Jenis Biaya deleted successfully');
};
