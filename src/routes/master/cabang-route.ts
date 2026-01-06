import { handleHTTPResponse } from '@/libs/http';
import { mustAuthMiddleware } from '@/middlewares/auth-middleware';
import { validatePayloadMiddleware } from '@/middlewares/validator-middleware';
import { paginationQueryValidator } from '@/models/common/pagination-model';
import {
  createCabangModelValidator,
  updateCabangModelValidator
} from '@/models/http/master/cabang-model';
import {
  createCabangService,
  deleteCabangService,
  getAllCabangService,
  getCabangByKodeService,
  updateCabangService
} from '@/services/master/cabang-service';
import { Router } from 'express';

const router = Router();
router.use(mustAuthMiddleware);

// Create Cabang
router.post('/', validatePayloadMiddleware(createCabangModelValidator), async (req, res) => {
  const httpResponse = await createCabangService(req.body);
  return handleHTTPResponse(res, httpResponse);
});

// Get all Cabang with pagination
router.get('/', validatePayloadMiddleware(paginationQueryValidator, 'query'), async (req, res) => {
  const httpResponse = await getAllCabangService(req.query as any);
  return handleHTTPResponse(res, httpResponse);
});

// Get cabang by kode
router.get('/:kode', async (req, res) => {
  const httpResponse = await getCabangByKodeService(req.params.kode);
  return handleHTTPResponse(res, httpResponse);
});

// Update Cabang
router.put('/:kode', validatePayloadMiddleware(updateCabangModelValidator), async (req, res) => {
  const httpResponse = await updateCabangService(req.params.kode, req.body);
  return handleHTTPResponse(res, httpResponse);
});

// Delete Cabang
router.delete('/:kode', async (req, res) => {
  const httpResponse = await deleteCabangService(req.params.kode);
  return handleHTTPResponse(res, httpResponse);
});

export default router;
