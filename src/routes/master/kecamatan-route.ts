import { handleHTTPResponse } from '@/libs/http';
import { mustAuthMiddleware } from '@/middlewares/auth-middleware';
import { validatePayloadMiddleware } from '@/middlewares/validator-middleware';
import { paginationQueryValidator } from '@/models/common/pagination-model';
import {
  createKecamatanModelValidator,
  updateKecamatanModelValidator
} from '@/models/http/master/kecamatan-model';
import {
  createKecamatanService,
  deleteKecamatanService,
  getAllKecamatanService,
  getKecamatanByKodeService,
  updateKecamatanService
} from '@/services/master/kecamatan-service';
import { Router } from 'express';

const router = Router();

router.use(mustAuthMiddleware);

// Create Kecamatan
router.post('/', validatePayloadMiddleware(createKecamatanModelValidator), async (req, res) => {
  const httpResponse = await createKecamatanService(req.body);
  return handleHTTPResponse(res, httpResponse);
});

// Get all Kecamatan with pagination
router.get('/', validatePayloadMiddleware(paginationQueryValidator, 'query'), async (req, res) => {
  const httpResponse = await getAllKecamatanService(req.query as any);
  return handleHTTPResponse(res, httpResponse);
});

// Get Kecamatan by kode
router.get('/:kode', async (req, res) => {
  const httpResponse = await getKecamatanByKodeService(req.params.kode);
  return handleHTTPResponse(res, httpResponse);
});

// Update Kecamatan
router.put('/:kode', validatePayloadMiddleware(updateKecamatanModelValidator), async (req, res) => {
  const httpResponse = await updateKecamatanService(req.params.kode, req.body);
  return handleHTTPResponse(res, httpResponse);
});

// Delete Kecamatan
router.delete('/:kode', async (req, res) => {
  const httpResponse = await deleteKecamatanService(req.params.kode);
  return handleHTTPResponse(res, httpResponse);
});

export default router;
