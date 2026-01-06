import { handleHTTPResponse } from '@/libs/http';
import { mustAuthMiddleware } from '@/middlewares/auth-middleware';
import { validatePayloadMiddleware } from '@/middlewares/validator-middleware';
import { paginationQueryValidator } from '@/models/common/pagination-model';
import {
  createKelompokBiayaModelValidator,
  updateKelompokBiayaModelValidator
} from '@/models/http/master/kelompok-biaya-model';
import {
  createKelompokBiayaService,
  deleteKelompokBiayaService,
  getAllKelompokBiayaService,
  getKelompokBiayaByKodeService,
  updateKelompokBiayaService
} from '@/services/master/kelompok-biaya-service';
import { Router } from 'express';

const router = Router();

router.use(mustAuthMiddleware);

// Create Kelompok Biaya
router.post('/', validatePayloadMiddleware(createKelompokBiayaModelValidator), async (req, res) => {
  const httpResponse = await createKelompokBiayaService(req.body);
  return handleHTTPResponse(res, httpResponse);
});

// Get all Kelompok Biaya with pagination
router.get('/', validatePayloadMiddleware(paginationQueryValidator, 'query'), async (req, res) => {
  const httpResponse = await getAllKelompokBiayaService(req.query as any);
  return handleHTTPResponse(res, httpResponse);
});

// Get Kelompok Biaya by kode
router.get('/:kode', async (req, res) => {
  const httpResponse = await getKelompokBiayaByKodeService(req.params.kode);
  return handleHTTPResponse(res, httpResponse);
});

// Update Kelompok Biaya
router.put(
  '/:kode',
  validatePayloadMiddleware(updateKelompokBiayaModelValidator),
  async (req, res) => {
    const httpResponse = await updateKelompokBiayaService(req.params.kode, req.body);
    return handleHTTPResponse(res, httpResponse);
  }
);

// Delete Kelompok Biaya
router.delete('/:kode', async (req, res) => {
  const httpResponse = await deleteKelompokBiayaService(req.params.kode);
  return handleHTTPResponse(res, httpResponse);
});

export default router;
