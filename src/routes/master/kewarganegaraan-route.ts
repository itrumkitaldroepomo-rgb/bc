import { handleHTTPResponse } from '@/libs/http';
import { mustAuthMiddleware } from '@/middlewares/auth-middleware';
import { validatePayloadMiddleware } from '@/middlewares/validator-middleware';
import { paginationQueryValidator } from '@/models/common/pagination-model';
import {
  createKewarganegaraanModelValidator,
  updateKewarganegaraanModelValidator
} from '@/models/http/master/kewarganegaraan-model';
import {
  createKewarganegaraanService,
  deleteKewarganegaraanService,
  getAllKewarganegaraanService,
  getKewarganegaraanByKodeService,
  updateKewarganegaraanService
} from '@/services/master/kewarganegaraan-service';
import { Router } from 'express';

const router = Router();

router.use(mustAuthMiddleware);

// Create Kewarganegaraan
router.post(
  '/',
  validatePayloadMiddleware(createKewarganegaraanModelValidator),
  async (req, res) => {
    const httpResponse = await createKewarganegaraanService(req.body);
    return handleHTTPResponse(res, httpResponse);
  }
);

// Get all Kewarganegaraan with pagination
router.get('/', validatePayloadMiddleware(paginationQueryValidator, 'query'), async (req, res) => {
  const httpResponse = await getAllKewarganegaraanService(req.query as any);
  return handleHTTPResponse(res, httpResponse);
});

// Get Kewarganegaraan by kode
router.get('/:kode', async (req, res) => {
  const httpResponse = await getKewarganegaraanByKodeService(req.params.kode);
  return handleHTTPResponse(res, httpResponse);
});

// Update Kewarganegaraan
router.put(
  '/:kode',
  validatePayloadMiddleware(updateKewarganegaraanModelValidator),
  async (req, res) => {
    const httpResponse = await updateKewarganegaraanService(req.params.kode, req.body);
    return handleHTTPResponse(res, httpResponse);
  }
);

// Delete Kewarganegaraan
router.delete('/:kode', async (req, res) => {
  const httpResponse = await deleteKewarganegaraanService(req.params.kode);
  return handleHTTPResponse(res, httpResponse);
});

export default router;
