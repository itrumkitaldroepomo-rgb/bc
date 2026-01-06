import { HTTPException } from '@/exceptions/http-exception';
import { HTTPResponse } from '@/libs/http';
import {
  CreatePasienPolisitemiModel,
  PaginationQuery,
  UpdatePasienPolisitemiModel
} from '@/models/http/master/pasien-polisitemi-model';
import * as pasienPolisitemiRepository from '@/repositories/master/pasien-polisitemi-repository';
import { StatusCodes } from 'http-status-codes';

export const createPasienPolisitemiService = async (
  payload: CreatePasienPolisitemiModel
): Promise<HTTPResponse<any>> => {
  const isNamaExists = await pasienPolisitemiRepository.isPasienPolisitemiExists({
    nama: payload.nama
  });
  if (isNamaExists) {
    throw new HTTPException(
      StatusCodes.CONFLICT,
      'Pasien Polisitemi with this name already exists'
    );
  }

  const lastPasienPolisitemi = await pasienPolisitemiRepository.findLastPasienPolisitemi();

  let newKodeNumber = 1;
  if (lastPasienPolisitemi) {
    const lastNumber = parseInt(lastPasienPolisitemi.kode.substring(1), 10);
    if (!isNaN(lastNumber)) {
      newKodeNumber = lastNumber + 1;
    }
  }

  const newKode = newKodeNumber.toString().padStart(3, '0');

  const dataToCreate = {
    ...payload,
    kode: newKode
  };

  const pasienPolisitemi = await pasienPolisitemiRepository.createPasienPolisitemi(dataToCreate);

  return new HTTPResponse()
    .withStatus(StatusCodes.CREATED)
    .withMessage('Pasien Polisitemi created successfully')
    .withData(pasienPolisitemi);
};

export const getPasienPolisitemiByKodeService = async (
  kode: string
): Promise<HTTPResponse<any>> => {
  const pasienPolisitemi = await pasienPolisitemiRepository.findPasienPolisitemiByKode(kode);
  if (!pasienPolisitemi) {
    throw new HTTPException(StatusCodes.NOT_FOUND, 'Pasien Polisitemi not found');
  }
  return new HTTPResponse()
    .withStatus(StatusCodes.OK)
    .withMessage('Pasien Polisitemi retrieved successfully')
    .withData(pasienPolisitemi);
};

export const getAllPasienPolisitemiService = async (
  query: PaginationQuery
): Promise<HTTPResponse<any>> => {
  const { page, per_page } = query;
  const { pasienPolisitemi, total } = await pasienPolisitemiRepository.findAllPasienPolisitemi(
    page ?? 1,
    per_page ?? 10
  );

  return new HTTPResponse()
    .withStatus(StatusCodes.OK)
    .withMessage('Pasien Polisitemi list retrieved successfully')
    .withData(pasienPolisitemi)
    .withPagination(total, page ?? 1, per_page ?? 10);
};

export const updatePasienPolisitemiService = async (
  kode: string,
  payload: UpdatePasienPolisitemiModel
): Promise<HTTPResponse<any>> => {
  const existingPasienPolisitemi =
    await pasienPolisitemiRepository.findPasienPolisitemiByKode(kode);
  if (!existingPasienPolisitemi) {
    throw new HTTPException(StatusCodes.NOT_FOUND, 'Pasien Polisitemi not found');
  }

  if (payload.nama) {
    const isNameTaken = await pasienPolisitemiRepository.isPasienPolisitemiExists({
      nama: payload.nama
    });
    if (isNameTaken && existingPasienPolisitemi.nama !== payload.nama) {
      throw new HTTPException(StatusCodes.CONFLICT, 'Pasien Polisitemi name already taken');
    }
  }

  const pasienPolisitemi = await pasienPolisitemiRepository.updatePasienPolisitemi(kode, payload);
  return new HTTPResponse()
    .withStatus(StatusCodes.OK)
    .withMessage('Pasien Polisitemi updated successfully')
    .withData(pasienPolisitemi);
};

export const deletePasienPolisitemiService = async (kode: string): Promise<HTTPResponse<any>> => {
  const existingPasienPolisitemi =
    await pasienPolisitemiRepository.findPasienPolisitemiByKode(kode);
  if (!existingPasienPolisitemi) {
    throw new HTTPException(StatusCodes.NOT_FOUND, 'Pasien Polisitemi not found');
  }
  await pasienPolisitemiRepository.deletePasienPolisitemi(kode);
  return new HTTPResponse()
    .withStatus(StatusCodes.OK)
    .withMessage('Pasien Polisitemi deleted successfully');
};
