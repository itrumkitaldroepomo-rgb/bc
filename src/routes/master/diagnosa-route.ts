import { handleHTTPResponse } from '@/libs/http';
import { mustAuthMiddleware } from '@/middlewares/auth-middleware';
import { validatePayloadMiddleware } from '@/middlewares/validator-middleware';
import { paginationQueryValidator } from '@/models/common/pagination-model';
import {
  createDiagnosaModelValidator,
  updateDiagnosaModelValidator
} from '@/models/http/master/diagnosa-model';
import {
  createDiagnosaService,
  deleteDiagnosaService,
  getAllDiagnosaService,
  getDiagnosaByKodeService,
  updateDiagnosaService
} from '@/services/master/diagnosa-service';
import { Router } from 'express';

const router = Router();

router.use(mustAuthMiddleware);

// Create Diagnosa
router.post('/', validatePayloadMiddleware(createDiagnosaModelValidator), async (req, res) => {
  const httpResponse = await createDiagnosaService(req.body);
  return handleHTTPResponse(res, httpResponse);
});

// Get all Diagnosa with pagination
router.get('/', validatePayloadMiddleware(paginationQueryValidator, 'query'), async (req, res) => {
  const httpResponse = await getAllDiagnosaService(req.query as any);
  return handleHTTPResponse(res, httpResponse);
});

// Get Diagnosa by kode
router.get('/:kode', async (req, res) => {
  const httpResponse = await getDiagnosaByKodeService(req.params.kode);
  return handleHTTPResponse(res, httpResponse);
});

// Update Diagnosa
router.put('/:kode', validatePayloadMiddleware(updateDiagnosaModelValidator), async (req, res) => {
  const httpResponse = await updateDiagnosaService(req.params.kode, req.body);
  return handleHTTPResponse(res, httpResponse);
});

// Delete Diagnosa
router.delete('/:kode', async (req, res) => {
  const httpResponse = await deleteDiagnosaService(req.params.kode);
  return handleHTTPResponse(res, httpResponse);
});

export default router;
