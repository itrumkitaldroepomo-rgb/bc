import { handleHTTPResponse } from '@/libs/http';
import { mustAuthMiddleware } from '@/middlewares/auth-middleware';
import { validatePayloadMiddleware } from '@/middlewares/validator-middleware';
import { paginationQueryValidator } from '@/models/common/pagination-model';
import {
  createPekerjaanModelValidator,
  updatePekerjaanModelValidator
} from '@/models/http/master/pekerjaan-model';
import {
  createPekerjaanService,
  deletePekerjaanService,
  getAllPekerjaanService,
  getPekerjaanByKodeService,
  updatePekerjaanService
} from '@/services/master/pekerjaan-service';
import { Router } from 'express';

const router = Router();

router.use(mustAuthMiddleware);

// Create Pekerjaan
router.post('/', validatePayloadMiddleware(createPekerjaanModelValidator), async (req, res) => {
  const httpResponse = await createPekerjaanService(req.body);
  return handleHTTPResponse(res, httpResponse);
});

// Get all Pekerjaan with pagination
router.get('/', validatePayloadMiddleware(paginationQueryValidator, 'query'), async (req, res) => {
  const httpResponse = await getAllPekerjaanService(req.query as any);
  return handleHTTPResponse(res, httpResponse);
});

// Get Pekerjaan by kode
router.get('/:kode', async (req, res) => {
  const httpResponse = await getPekerjaanByKodeService(req.params.kode);
  return handleHTTPResponse(res, httpResponse);
});

// Update Pekerjaan
router.put('/:kode', validatePayloadMiddleware(updatePekerjaanModelValidator), async (req, res) => {
  const httpResponse = await updatePekerjaanService(req.params.kode, req.body);
  return handleHTTPResponse(res, httpResponse);
});

// Delete Pekerjaan
router.delete('/:kode', async (req, res) => {
  const httpResponse = await deletePekerjaanService(req.params.kode);
  return handleHTTPResponse(res, httpResponse);
});

export default router;
