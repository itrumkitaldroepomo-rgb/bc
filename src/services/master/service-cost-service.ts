import { HTTPException } from '@/exceptions/http-exception';
import { HTTPResponse } from '@/libs/http';
import {
  CreateServiceCostModel,
  UpdateServiceCostModel,
  PaginationQuery
} from '@/models/http/master/service-cost-model';
import * as serviceCostRepository from '@/repositories/master/service-cost-repository';
import * as jenisBiayaRepository from '@/repositories/master/jenis-biaya-repository';
import * as kelompokBiayaRepository from '@/repositories/master/kelompok-biaya-repository';
import { StatusCodes } from 'http-status-codes';

export const createServiceCostService = async (
  payload: CreateServiceCostModel
): Promise<HTTPResponse<any>> => {
  const isJenisBiayaExist = await jenisBiayaRepository.isJenisBiayaExists({
    kode: payload.kode_jenis_biaya
  });
  if (!isJenisBiayaExist) {
    throw new HTTPException(StatusCodes.BAD_REQUEST, 'Jenis Biaya with this kode didnt exists');
  }

  const isKelompokBiayaExist = await kelompokBiayaRepository.isKelompokBiayaExists({
    kode: payload.kode_kelompok_biaya
  });
  if (!isKelompokBiayaExist) {
    throw new HTTPException(StatusCodes.BAD_REQUEST, 'Kelompok Biaya with this kode didnt exists');
  }

  // Generate new kode
  const lastServiceCost = await serviceCostRepository.findLastServiceCost();
  let newKode = '001';

  if (lastServiceCost && !isNaN(parseInt(lastServiceCost.kode, 10))) {
    const lastKodeInt = parseInt(lastServiceCost.kode, 10);
    newKode = (lastKodeInt + 1).toString().padStart(3, '0');
  }

  const dataToCreate = {
    ...payload,
    kode: newKode
  };

  const serviceCost = await serviceCostRepository.createServiceCost(dataToCreate);
  return new HTTPResponse()
    .withStatus(StatusCodes.CREATED)
    .withMessage('Service Cost created successfully')
    .withData(serviceCost);
};

export const getServiceCostByKodeService = async (kode: string): Promise<HTTPResponse<any>> => {
  const serviceCost = await serviceCostRepository.findServiceCostByKode(kode);
  if (!serviceCost) {
    throw new HTTPException(StatusCodes.NOT_FOUND, 'Service Cost not found');
  }
  return new HTTPResponse()
    .withStatus(StatusCodes.OK)
    .withMessage('Service Cost retrieved successfully')
    .withData(serviceCost);
};

export const getAllServiceCostService = async (
  query: PaginationQuery
): Promise<HTTPResponse<any>> => {
  const { page, per_page } = query;
  const { serviceCost, total } = await serviceCostRepository.findAllServiceCost(page, per_page);

  const response = new HTTPResponse()
    .withStatus(StatusCodes.OK)
    .withMessage('Service Cost list retrieved successfully')
    .withData(serviceCost);

  if (page && per_page) {
    response.withPagination(total, page, per_page);
  }

  return response;
};

export const updateServiceCostService = async (
  kode: string,
  payload: UpdateServiceCostModel
): Promise<HTTPResponse<any>> => {
  const existingServiceCost = await serviceCostRepository.findServiceCostByKode(kode);
  if (!existingServiceCost) {
    throw new HTTPException(StatusCodes.NOT_FOUND, 'Service Cost not found');
  }

  if (payload.kode_jenis_biaya) {
    const isJenisBiayaExist = await jenisBiayaRepository.isJenisBiayaExists({
      kode: payload.kode_jenis_biaya
    });
    if (!isJenisBiayaExist) {
      throw new HTTPException(StatusCodes.BAD_REQUEST, 'Jenis Biaya with this kode didnt exists');
    }
  }

  if (payload.kode_kelompok_biaya) {
    const isKelompokBiayaExist = await kelompokBiayaRepository.isKelompokBiayaExists({
      kode: payload.kode_kelompok_biaya
    });
    if (!isKelompokBiayaExist) {
      throw new HTTPException(
        StatusCodes.BAD_REQUEST,
        'Kelompok Biaya with this kode didnt exists'
      );
    }
  }

  const serviceCost = await serviceCostRepository.updateServiceCost(kode, payload);
  return new HTTPResponse()
    .withStatus(StatusCodes.OK)
    .withMessage('Service Cost updated successfully')
    .withData(serviceCost);
};

export const deleteServiceCostService = async (kode: string): Promise<HTTPResponse<any>> => {
  const existingServiceCost = await serviceCostRepository.findServiceCostByKode(kode);
  if (!existingServiceCost) {
    throw new HTTPException(StatusCodes.NOT_FOUND, 'Service Cost not found');
  }
  await serviceCostRepository.deleteServiceCost(kode);
  return new HTTPResponse()
    .withStatus(StatusCodes.OK)
    .withMessage('Service Cost deleted successfully');
};
