import { HTTPException } from '@/exceptions/http-exception';
import { HTTPResponse } from '@/libs/http';
import {
  CreateTujuanDarahModel,
  PaginationQuery,
  UpdateTujuanDarahModel
} from '@/models/http/master/tujuan-darah-model';
import * as kelompokRumahSakitRepository from '@/repositories/master/kelompok-rs-repository';
import * as tujuanDarahRepository from '@/repositories/master/tujuan-darah-repository';
import { StatusCodes } from 'http-status-codes';

export const createTujuanDarahService = async (
  payload: CreateTujuanDarahModel
): Promise<HTTPResponse<any>> => {
  const isExists = await tujuanDarahRepository.isTujuanDarahExists({
    nama: payload.nama
  });
  if (isExists) {
    throw new HTTPException(
      StatusCodes.CONFLICT,
      'Kelompok Rumah Sakit with this nama already exists'
    );
  }

  const kodeKelompokRumahSakit = payload.kode_kelompok;

  const cabang =
    await kelompokRumahSakitRepository.findKelompokRumahSakitByKode(kodeKelompokRumahSakit);
  if (!cabang) {
    throw new HTTPException(StatusCodes.NOT_FOUND, 'Kelompok rumah sakit not found');
  }

  // Generate new kode
  const lastTujuanDarah = await tujuanDarahRepository.findLastTujuanDarah();
  let newKode = '001';

  if (lastTujuanDarah && !isNaN(parseInt(lastTujuanDarah.kode, 10))) {
    const lastKodeInt = parseInt(lastTujuanDarah.kode, 10);
    newKode = (lastKodeInt + 1).toString().padStart(3, '0');
  }

  const dataToCreate = {
    ...payload,
    kode: newKode
  };

  const tujuanDarah = await tujuanDarahRepository.createTujuanDarah(dataToCreate);
  return new HTTPResponse()
    .withStatus(StatusCodes.CREATED)
    .withMessage('Kelompok Rumah Sakit created successfully')
    .withData(tujuanDarah);
};

export const getTujuanDarahByKodeService = async (kode: string): Promise<HTTPResponse<any>> => {
  const tujuanDarah = await tujuanDarahRepository.findTujuanDarahByKode(kode);
  if (!tujuanDarah) {
    throw new HTTPException(StatusCodes.NOT_FOUND, 'Kelompok Rumah Sakit not found');
  }
  return new HTTPResponse()
    .withStatus(StatusCodes.OK)
    .withMessage('Kelompok Rumah Sakit retrieved successfully')
    .withData(tujuanDarah);
};

export const getAllTujuanDarahService = async (
  query: PaginationQuery
): Promise<HTTPResponse<any>> => {
  const { page, per_page } = query;
  const { tujuanDarah, total } = await tujuanDarahRepository.findAllTujuanDarah(page, per_page);

  const response = new HTTPResponse()
    .withStatus(StatusCodes.OK)
    .withMessage('Kelompok Rumah Sakit list retrieved successfully')
    .withData(tujuanDarah);

  if (page && per_page) {
    response.withPagination(total, page, per_page);
  }

  return response;
};

export const updateTujuanDarahService = async (
  kode: string,
  payload: UpdateTujuanDarahModel
): Promise<HTTPResponse<any>> => {
  const existingTujuanDarah = await tujuanDarahRepository.findTujuanDarahByKode(kode);
  if (!existingTujuanDarah) {
    throw new HTTPException(StatusCodes.NOT_FOUND, 'Kelompok Rumah Sakit not found');
  }

  if (payload.nama) {
    const isNameTaken = await tujuanDarahRepository.isTujuanDarahExists({
      nama: payload.nama
    });
    if (isNameTaken && existingTujuanDarah.nama !== payload.nama) {
      throw new HTTPException(StatusCodes.CONFLICT, 'Kelompok Rumah Sakit name already taken');
    }
  }

  const tujuanDarah = await tujuanDarahRepository.updateTujuanDarah(kode, payload);
  return new HTTPResponse()
    .withStatus(StatusCodes.OK)
    .withMessage('Kelompok Rumah Sakit updated successfully')
    .withData(tujuanDarah);
};

export const deleteTujuanDarahService = async (kode: string): Promise<HTTPResponse<any>> => {
  const existingTujuanDarah = await tujuanDarahRepository.findTujuanDarahByKode(kode);
  if (!existingTujuanDarah) {
    throw new HTTPException(StatusCodes.NOT_FOUND, 'Kelompok Rumah Sakit not found');
  }
  await tujuanDarahRepository.deleteTujuanDarah(kode);
  return new HTTPResponse()
    .withStatus(StatusCodes.OK)
    .withMessage('Kelompok Rumah Sakit deleted successfully');
};
