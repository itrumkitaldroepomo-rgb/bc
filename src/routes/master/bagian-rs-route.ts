import { handleHTTPResponse } from '@/libs/http';
import { mustAuthMiddleware } from '@/middlewares/auth-middleware';
import { validatePayloadMiddleware } from '@/middlewares/validator-middleware';
import { paginationQueryValidator } from '@/models/common/pagination-model';
import {
  createBagianRumahSakitModelValidator,
  updateBagianRumahSakitModelValidator
} from '@/models/http/master/bagian-rs-model';
import {
  createBagianRumahSakitService,
  deleteBagianRumahSakitService,
  getAllBagianRumahSakitService,
  getBagianRumahSakitByKodeService,
  updateBagianRumahSakitService
} from '@/services/master/bagian-rs-service';
import { Router } from 'express';

const router = Router();

router.use(mustAuthMiddleware);

// Create Bagian Rumah Sakit
router.post(
  '/',
  validatePayloadMiddleware(createBagianRumahSakitModelValidator),
  async (req, res) => {
    const httpResponse = await createBagianRumahSakitService(req.body);
    return handleHTTPResponse(res, httpResponse);
  }
);

// Get all Bagian Rumah Sakit with pagination
router.get('/', validatePayloadMiddleware(paginationQueryValidator, 'query'), async (req, res) => {
  const httpResponse = await getAllBagianRumahSakitService(req.query as any);
  return handleHTTPResponse(res, httpResponse);
});

// Get Bagian Rumah Sakit by kode
router.get('/:kode', async (req, res) => {
  const httpResponse = await getBagianRumahSakitByKodeService(req.params.kode);
  return handleHTTPResponse(res, httpResponse);
});

// Update Bagian Rumah Sakit
router.put(
  '/:kode',
  validatePayloadMiddleware(updateBagianRumahSakitModelValidator),
  async (req, res) => {
    const httpResponse = await updateBagianRumahSakitService(req.params.kode, req.body);
    return handleHTTPResponse(res, httpResponse);
  }
);

// Delete Bagian Rumah Sakit
router.delete('/:kode', async (req, res) => {
  const httpResponse = await deleteBagianRumahSakitService(req.params.kode);
  return handleHTTPResponse(res, httpResponse);
});

export default router;
