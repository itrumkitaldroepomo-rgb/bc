import { handleHTTPResponse } from '@/libs/http';
import { mustAuthMiddleware } from '@/middlewares/auth-middleware';
import { validatePayloadMiddleware } from '@/middlewares/validator-middleware';
import { paginationQueryValidator } from '@/models/common/pagination-model';
import {
  createMobilUnitModelValidator,
  updateMobilUnitModelValidator
} from '@/models/http/master/mobil-unit-model';
import {
  createMobilUnitService,
  deleteMobilUnitService,
  getAllMobilUnitService,
  getMobilUnitByKodeService,
  updateMobilUnitService
} from '@/services/master/mobil-unit-service';
import { Router } from 'express';

const router = Router();

router.use(mustAuthMiddleware);

// Create Mobil Unit
router.post('/', validatePayloadMiddleware(createMobilUnitModelValidator), async (req, res) => {
  const httpResponse = await createMobilUnitService(req.body);
  return handleHTTPResponse(res, httpResponse);
});

// Get all Mobil Unit with pagination
router.get('/', validatePayloadMiddleware(paginationQueryValidator, 'query'), async (req, res) => {
  const httpResponse = await getAllMobilUnitService(req.query as any);
  return handleHTTPResponse(res, httpResponse);
});

// Get Mobil Unit by kode
router.get('/:kode', async (req, res) => {
  const httpResponse = await getMobilUnitByKodeService(req.params.kode);
  return handleHTTPResponse(res, httpResponse);
});

// Update Mobil Unit
router.put('/:kode', validatePayloadMiddleware(updateMobilUnitModelValidator), async (req, res) => {
  const httpResponse = await updateMobilUnitService(req.params.kode, req.body);
  return handleHTTPResponse(res, httpResponse);
});

// Delete Mobil Unit
router.delete('/:kode', async (req, res) => {
  const httpResponse = await deleteMobilUnitService(req.params.kode);
  return handleHTTPResponse(res, httpResponse);
});

export default router;
