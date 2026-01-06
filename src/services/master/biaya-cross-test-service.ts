import { HTTPException } from '@/exceptions/http-exception';
import { HTTPResponse } from '@/libs/http';
import { UpdateBiayaCrossTestModel } from '@/models/http/master/biaya-cross-test-model';
import * as biayacrosstestRepository from '@/repositories/master/biaya-cross-test-repository';
import { StatusCodes } from 'http-status-codes';

export const getBiayaCrossTestByKodeService = async (): Promise<HTTPResponse<any>> => {
  const biayacrosstest = await biayacrosstestRepository.findBiayaCrossTestByKode();
  if (!biayacrosstest) {
    throw new HTTPException(StatusCodes.NOT_FOUND, 'Biaya Cross Test not found');
  }
  return new HTTPResponse()
    .withStatus(StatusCodes.OK)
    .withMessage('Biaya Cross Test retrieved successfully')
    .withData(biayacrosstest);
};

export const updateBiayaCrossTestService = async (
  payload: UpdateBiayaCrossTestModel
): Promise<HTTPResponse<any>> => {
  const biayacrosstest = await biayacrosstestRepository.updateBiayaCrossTest(payload);
  return new HTTPResponse()
    .withStatus(StatusCodes.OK)
    .withMessage('Biaya Cross Test updated successfully')
    .withData(biayacrosstest);
};
