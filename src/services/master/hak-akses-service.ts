import { HTTPResponse } from '@/libs/http';
import { PaginationQuery } from '@/models/http/master/hak-akses-model';
import * as hakAksesRepository from '@/repositories/master/hak-akses-repository';
import { StatusCodes } from 'http-status-codes';

export const getHakAksesByKodeService = async (kode: string): Promise<HTTPResponse<any>> => {
  const hakAkses = await hakAksesRepository.findHakAksesByKode(kode);
  return new HTTPResponse()
    .withStatus(StatusCodes.OK)
    .withMessage('Hak akses retrieved successfully')
    .withData(hakAkses);
};

export const getAllHakAksesService = async (query: PaginationQuery): Promise<HTTPResponse<any>> => {
  const { page, per_page } = query;
  const { hakAkses, total } = await hakAksesRepository.findAllHakAkses(page, per_page);

  const response = new HTTPResponse()
    .withStatus(StatusCodes.OK)
    .withMessage('Hak Akses list retrieved successfully')
    .withData(hakAkses);

  if (page && per_page) {
    response.withPagination(total, page, per_page);
  }

  return response;
};
