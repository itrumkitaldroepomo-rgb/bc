import { handleHTTPResponse } from '@/libs/http';
import { mustAuthMiddleware } from '@/middlewares/auth-middleware';
import { validatePayloadMiddleware } from '@/middlewares/validator-middleware';
import { paginationQueryValidator } from '@/models/common/pagination-model';
import {
  createAsalDarahModelValidator,
  updateAsalDarahModelValidator
} from '@/models/http/master/asal-darah-model';
import {
  createAsalDarahService,
  deleteAsalDarahService,
  getAllAsalDarahService,
  getAsalDarahByKodeService,
  updateAsalDarahService
} from '@/services/master/asal-darah-service';
import { Router } from 'express';

const router = Router();
router.use(mustAuthMiddleware);

// Create Asal Darah
router.post('/', validatePayloadMiddleware(createAsalDarahModelValidator), async (req, res) => {
  const httpResponse = await createAsalDarahService(req.body);
  return handleHTTPResponse(res, httpResponse);
});

// Get all Asal Darah with pagination
router.get('/', validatePayloadMiddleware(paginationQueryValidator, 'query'), async (req, res) => {
  const httpResponse = await getAllAsalDarahService(req.query as any);
  return handleHTTPResponse(res, httpResponse);
});

// Get Asal Darah by kode
router.get('/:kode', async (req, res) => {
  const httpResponse = await getAsalDarahByKodeService(req.params.kode);
  return handleHTTPResponse(res, httpResponse);
});

// Update Asal Darah
router.put('/:kode', validatePayloadMiddleware(updateAsalDarahModelValidator), async (req, res) => {
  const httpResponse = await updateAsalDarahService(req.params.kode, req.body);
  return handleHTTPResponse(res, httpResponse);
});

// Delete Asal Darah
router.delete('/:kode', async (req, res) => {
  const httpResponse = await deleteAsalDarahService(req.params.kode);
  return handleHTTPResponse(res, httpResponse);
});

export default router;
