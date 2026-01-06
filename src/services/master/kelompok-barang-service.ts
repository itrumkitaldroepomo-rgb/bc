import { HTTPException } from '@/exceptions/http-exception';
import { HTTPResponse } from '@/libs/http';
import {
  CreateKelompokBarangModel,
  UpdateKelompokBarangModel,
  PaginationQuery
} from '@/models/http/master/kelompok-barang-model';
import * as kelompokBarangRepository from '@/repositories/master/kelompok-barang-repository';
import { StatusCodes } from 'http-status-codes';

export const createKelompokBarangService = async (
  payload: CreateKelompokBarangModel
): Promise<HTTPResponse<any>> => {
  const isExists = await kelompokBarangRepository.isKelompokBarangExists({ nama: payload.nama });
  if (isExists) {
    throw new HTTPException(StatusCodes.CONFLICT, 'Kelompok Barang with this nama already exists');
  }

  // Generate new kode
  const lastKelompokBarang = await kelompokBarangRepository.findLastKelompokBarang();
  let newKode = '001';

  if (lastKelompokBarang && !isNaN(parseInt(lastKelompokBarang.kode, 10))) {
    const lastKodeInt = parseInt(lastKelompokBarang.kode, 10);
    newKode = (lastKodeInt + 1).toString().padStart(3, '0');
  }

  const dataToCreate = {
    ...payload,
    kode: newKode
  };

  const kelompokBarang = await kelompokBarangRepository.createKelompokBarang(dataToCreate);
  return new HTTPResponse()
    .withStatus(StatusCodes.CREATED)
    .withMessage('Kelompok Barang created successfully')
    .withData(kelompokBarang);
};

export const getKelompokBarangByKodeService = async (kode: string): Promise<HTTPResponse<any>> => {
  const kelompokBarang = await kelompokBarangRepository.findKelompokBarangByKode(kode);
  if (!kelompokBarang) {
    throw new HTTPException(StatusCodes.NOT_FOUND, 'KelompokBarang not found');
  }
  return new HTTPResponse()
    .withStatus(StatusCodes.OK)
    .withMessage('Kelompok Barang retrieved successfully')
    .withData(kelompokBarang);
};

export const getAllKelompokBarangService = async (
  query: PaginationQuery
): Promise<HTTPResponse<any>> => {
  const { page, per_page } = query;
  const { kelompokBarang, total } = await kelompokBarangRepository.findAllKelompokBarang(
    page,
    per_page
  );

  const response = new HTTPResponse()
    .withStatus(StatusCodes.OK)
    .withMessage('Kelompok Barang list retrieved successfully')
    .withData(kelompokBarang);

  if (page && per_page) {
    response.withPagination(total, page, per_page);
  }

  return response;
};

export const updateKelompokBarangService = async (
  kode: string,
  payload: UpdateKelompokBarangModel
): Promise<HTTPResponse<any>> => {
  const existingKelompokBarang = await kelompokBarangRepository.findKelompokBarangByKode(kode);
  if (!existingKelompokBarang) {
    throw new HTTPException(StatusCodes.NOT_FOUND, 'Kelompok Barang not found');
  }

  if (payload.nama) {
    const isNameTaken = await kelompokBarangRepository.isKelompokBarangExists({
      nama: payload.nama
    });
    if (isNameTaken && existingKelompokBarang.nama !== payload.nama) {
      throw new HTTPException(StatusCodes.CONFLICT, 'Kelompok Barang name already taken');
    }
  }

  const kelompokBarang = await kelompokBarangRepository.updateKelompokBarang(kode, payload);
  return new HTTPResponse()
    .withStatus(StatusCodes.OK)
    .withMessage('Kelompok Barang updated successfully')
    .withData(kelompokBarang);
};

export const deleteKelompokBarangService = async (kode: string): Promise<HTTPResponse<any>> => {
  const existingKelompokBarang = await kelompokBarangRepository.findKelompokBarangByKode(kode);
  if (!existingKelompokBarang) {
    throw new HTTPException(StatusCodes.NOT_FOUND, 'Kelompok Barang not found');
  }
  await kelompokBarangRepository.deleteKelompokBarang(kode);
  return new HTTPResponse()
    .withStatus(StatusCodes.OK)
    .withMessage('Kelompok Barang deleted successfully');
};
