import { handleHTTPResponse } from '@/libs/http';
import { mustAuthMiddleware } from '@/middlewares/auth-middleware';
import { validatePayloadMiddleware } from '@/middlewares/validator-middleware';
import { paginationQueryValidator } from '@/models/common/pagination-model';
import {
  createJabatanModelValidator,
  updateJabatanModelValidator
} from '@/models/http/master/jabatan-model';
import {
  createJabatanService,
  deleteJabatanService,
  getAllJabatanService,
  getJabatanByKodeService,
  updateJabatanService
} from '@/services/master/jabatan-service';
import { Router } from 'express';

const router = Router();

router.use(mustAuthMiddleware);

// Create Jabatan
router.post('/', validatePayloadMiddleware(createJabatanModelValidator), async (req, res) => {
  const httpResponse = await createJabatanService(req.body);
  return handleHTTPResponse(res, httpResponse);
});

// Get all Jabatan with pagination
router.get('/', validatePayloadMiddleware(paginationQueryValidator, 'query'), async (req, res) => {
  const httpResponse = await getAllJabatanService(req.query as any);
  return handleHTTPResponse(res, httpResponse);
});

// Get Jabatan by kode
router.get('/:kode', async (req, res) => {
  const httpResponse = await getJabatanByKodeService(req.params.kode);
  return handleHTTPResponse(res, httpResponse);
});

// Update Jabatan
router.put('/:kode', validatePayloadMiddleware(updateJabatanModelValidator), async (req, res) => {
  const httpResponse = await updateJabatanService(req.params.kode, req.body);
  return handleHTTPResponse(res, httpResponse);
});

// Delete Jabatan
router.delete('/:kode', async (req, res) => {
  const httpResponse = await deleteJabatanService(req.params.kode);
  return handleHTTPResponse(res, httpResponse);
});

export default router;
