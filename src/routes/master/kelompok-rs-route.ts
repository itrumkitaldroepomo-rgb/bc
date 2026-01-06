import { handleHTTPResponse } from '@/libs/http';
import { mustAuthMiddleware } from '@/middlewares/auth-middleware';
import { validatePayloadMiddleware } from '@/middlewares/validator-middleware';
import { paginationQueryValidator } from '@/models/common/pagination-model';
import {
  createKelompokRumahSakitModelValidator,
  updateKelompokRumahSakitModelValidator
} from '@/models/http/master/kelompok-rs-model';
import {
  createKelompokRumahSakitService,
  deleteKelompokRumahSakitService,
  getAllKelompokRumahSakitService,
  getKelompokRumahSakitByKodeService,
  updateKelompokRumahSakitService
} from '@/services/master/kelompok-rs-service';
import { Router } from 'express';

const router = Router();

router.use(mustAuthMiddleware);

// Create Kelompok Rumah Sakit
router.post(
  '/',
  validatePayloadMiddleware(createKelompokRumahSakitModelValidator),
  async (req, res) => {
    const httpResponse = await createKelompokRumahSakitService(req.body);
    return handleHTTPResponse(res, httpResponse);
  }
);

// Get all Kelompok Rumah Sakit with pagination
router.get('/', validatePayloadMiddleware(paginationQueryValidator, 'query'), async (req, res) => {
  const httpResponse = await getAllKelompokRumahSakitService(req.query as any);
  return handleHTTPResponse(res, httpResponse);
});

// Get Kelompok Rumah Sakit by kode
router.get('/:kode', async (req, res) => {
  const httpResponse = await getKelompokRumahSakitByKodeService(req.params.kode);
  return handleHTTPResponse(res, httpResponse);
});

// Update Kelompok Rumah Sakit
router.put(
  '/:kode',
  validatePayloadMiddleware(updateKelompokRumahSakitModelValidator),
  async (req, res) => {
    const httpResponse = await updateKelompokRumahSakitService(req.params.kode, req.body);
    return handleHTTPResponse(res, httpResponse);
  }
);

// Delete Kelompok Rumah Sakit
router.delete('/:kode', async (req, res) => {
  const httpResponse = await deleteKelompokRumahSakitService(req.params.kode);
  return handleHTTPResponse(res, httpResponse);
});

export default router;
