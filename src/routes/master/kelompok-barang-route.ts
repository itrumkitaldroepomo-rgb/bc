import { handleHTTPResponse } from '@/libs/http';
import { mustAuthMiddleware } from '@/middlewares/auth-middleware';
import { validatePayloadMiddleware } from '@/middlewares/validator-middleware';
import { paginationQueryValidator } from '@/models/common/pagination-model';
import {
  createKelompokBarangModelValidator,
  updateKelompokBarangModelValidator
} from '@/models/http/master/kelompok-barang-model';
import {
  createKelompokBarangService,
  deleteKelompokBarangService,
  getAllKelompokBarangService,
  getKelompokBarangByKodeService,
  updateKelompokBarangService
} from '@/services/master/kelompok-barang-service';
import { Router } from 'express';

const router = Router();

router.use(mustAuthMiddleware);

// Create Kelompok Barang
router.post(
  '/',
  validatePayloadMiddleware(createKelompokBarangModelValidator),
  async (req, res) => {
    const httpResponse = await createKelompokBarangService(req.body);
    return handleHTTPResponse(res, httpResponse);
  }
);

// Get all Kelompok Barang with pagination
router.get('/', validatePayloadMiddleware(paginationQueryValidator, 'query'), async (req, res) => {
  const httpResponse = await getAllKelompokBarangService(req.query as any);
  return handleHTTPResponse(res, httpResponse);
});

// Get Kelompok Barang by kode
router.get('/:kode', async (req, res) => {
  const httpResponse = await getKelompokBarangByKodeService(req.params.kode);
  return handleHTTPResponse(res, httpResponse);
});

// Update Kelompok Barang
router.put(
  '/:kode',
  validatePayloadMiddleware(updateKelompokBarangModelValidator),
  async (req, res) => {
    const httpResponse = await updateKelompokBarangService(req.params.kode, req.body);
    return handleHTTPResponse(res, httpResponse);
  }
);

// Delete Kelompok Barang
router.delete('/:kode', async (req, res) => {
  const httpResponse = await deleteKelompokBarangService(req.params.kode);
  return handleHTTPResponse(res, httpResponse);
});

export default router;
