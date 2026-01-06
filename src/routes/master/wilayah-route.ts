import { handleHTTPResponse } from '@/libs/http';
import { mustAuthMiddleware } from '@/middlewares/auth-middleware';
import { validatePayloadMiddleware } from '@/middlewares/validator-middleware';
import { paginationQueryValidator } from '@/models/common/pagination-model';
import {
  createWilayahModelValidator,
  updateWilayahModelValidator
} from '@/models/http/master/wilayah-model';
import {
  createWilayahService,
  deleteWilayahService,
  getAllWilayahService,
  getWilayahByKodeService,
  updateWilayahService
} from '@/services/master/wilayah-service';
import { Router } from 'express';

const router = Router();

router.use(mustAuthMiddleware);

// Create Wilayah
router.post('/', validatePayloadMiddleware(createWilayahModelValidator), async (req, res) => {
  const httpResponse = await createWilayahService(req.body);
  return handleHTTPResponse(res, httpResponse);
});

// Get all Wilayah with pagination
router.get('/', validatePayloadMiddleware(paginationQueryValidator, 'query'), async (req, res) => {
  const httpResponse = await getAllWilayahService(req.query as any);
  return handleHTTPResponse(res, httpResponse);
});

// Get Wilayah by kode
router.get('/:kode', async (req, res) => {
  const httpResponse = await getWilayahByKodeService(req.params.kode);
  return handleHTTPResponse(res, httpResponse);
});

// Update Wilayah
router.put('/:kode', validatePayloadMiddleware(updateWilayahModelValidator), async (req, res) => {
  const httpResponse = await updateWilayahService(req.params.kode, req.body);
  return handleHTTPResponse(res, httpResponse);
});

// Delete Wilayah
router.delete('/:kode', async (req, res) => {
  const httpResponse = await deleteWilayahService(req.params.kode);
  return handleHTTPResponse(res, httpResponse);
});

export default router;
