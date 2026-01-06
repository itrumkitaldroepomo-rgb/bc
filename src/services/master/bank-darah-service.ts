import { HTTPException } from '@/exceptions/http-exception';
import { HTTPResponse } from '@/libs/http';
import {
  CreateBankDarahModel,
  UpdateBankDarahModel,
  GetAllBankDarahQuery
} from '@/models/http/master/bank-darah-model';
import * as bankDarahRepository from '@/repositories/master/bank-darah-repository';
import { StatusCodes } from 'http-status-codes';

export const createBankDarahService = async (
  payload: CreateBankDarahModel
): Promise<HTTPResponse<any>> => {
  const isExists = await bankDarahRepository.isBankDarahExists({ nama: payload.nama });
  if (isExists) {
    throw new HTTPException(StatusCodes.CONFLICT, 'Bank Darah with this nama already exists');
  }

  // Generate new kode
  const lastBankDarah = await bankDarahRepository.findLastBankDarah();
  let newKode = '001';

  if (lastBankDarah && !isNaN(parseInt(lastBankDarah.kode, 10))) {
    const lastKodeInt = parseInt(lastBankDarah.kode, 10);
    newKode = (lastKodeInt + 1).toString().padStart(3, '0');
  }

  const dataToCreate = {
    ...payload,
    kode: newKode
  };

  const bankDarah = await bankDarahRepository.createBankDarah(dataToCreate);
  return new HTTPResponse()
    .withStatus(StatusCodes.CREATED)
    .withMessage('Bank Darah created successfully')
    .withData(bankDarah);
};

export const getBankDarahByKodeService = async (kode: string): Promise<HTTPResponse<any>> => {
  const bankDarah = await bankDarahRepository.findBankDarahByKode(kode);
  if (!bankDarah) {
    throw new HTTPException(StatusCodes.NOT_FOUND, 'Bank Darah not found');
  }
  return new HTTPResponse()
    .withStatus(StatusCodes.OK)
    .withMessage('Bank Darah retrieved successfully')
    .withData(bankDarah);
};

export const getAllBankDarahService = async (
  query: GetAllBankDarahQuery
): Promise<HTTPResponse<any>> => {
  const { jenis, page, per_page } = query;
  const { bankDarah, total } = await bankDarahRepository.findAllBankDarah(page, per_page, jenis);

  const response = new HTTPResponse()
    .withStatus(StatusCodes.OK)
    .withMessage('Bank Darah list retrieved successfully')
    .withData(bankDarah);

  if (page && per_page) {
    response.withPagination(total, page, per_page);
  }

  return response;
};

export const updateBankDarahService = async (
  kode: string,
  payload: UpdateBankDarahModel
): Promise<HTTPResponse<any>> => {
  const existingBankDarah = await bankDarahRepository.findBankDarahByKode(kode);
  if (!existingBankDarah) {
    throw new HTTPException(StatusCodes.NOT_FOUND, 'Bank Darah not found');
  }

  if (payload.nama) {
    const isNameTaken = await bankDarahRepository.isBankDarahExists({ nama: payload.nama });
    if (isNameTaken && existingBankDarah.nama !== payload.nama) {
      throw new HTTPException(StatusCodes.CONFLICT, 'Bank Darah name already taken');
    }
  }

  const bankDarah = await bankDarahRepository.updateBankDarah(kode, payload);
  return new HTTPResponse()
    .withStatus(StatusCodes.OK)
    .withMessage('Bank Darah updated successfully')
    .withData(bankDarah);
};

export const deleteBankDarahService = async (kode: string): Promise<HTTPResponse<any>> => {
  const existingBankDarah = await bankDarahRepository.findBankDarahByKode(kode);
  if (!existingBankDarah) {
    throw new HTTPException(StatusCodes.NOT_FOUND, 'Bank Darah not found');
  }
  await bankDarahRepository.deleteBankDarah(kode);
  return new HTTPResponse()
    .withStatus(StatusCodes.OK)
    .withMessage('Bank Darah deleted successfully');
};
