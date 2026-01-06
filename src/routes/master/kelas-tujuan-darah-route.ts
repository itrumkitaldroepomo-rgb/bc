import { handleHTTPResponse } from '@/libs/http';
import { mustAuthMiddleware } from '@/middlewares/auth-middleware';
import { validatePayloadMiddleware } from '@/middlewares/validator-middleware';
import { paginationQueryValidator } from '@/models/common/pagination-model';
import {
  createKelasTujuanDarahModelValidator,
  updateKelasTujuanDarahModelValidator
} from '@/models/http/master/kelas-tujuan-darah-model';
import {
  createKelasTujuanDarahService,
  deleteKelasTujuanDarahService,
  getAllKelasTujuanDarahService,
  getKelasTujuanDarahByKodeService,
  updateKelasTujuanDarahService
} from '@/services/master/kelas-tujuan-darah-service';
import { Router } from 'express';

const router = Router();

router.use(mustAuthMiddleware);

// Create Kelas Tujuan Darah
router.post(
  '/',
  validatePayloadMiddleware(createKelasTujuanDarahModelValidator),
  async (req, res) => {
    const httpResponse = await createKelasTujuanDarahService(req.body);
    return handleHTTPResponse(res, httpResponse);
  }
);

// Get all Kelas Tujuan Darah with pagination
router.get('/', validatePayloadMiddleware(paginationQueryValidator, 'query'), async (req, res) => {
  const httpResponse = await getAllKelasTujuanDarahService(req.query as any);
  return handleHTTPResponse(res, httpResponse);
});

// Get Kelas Tujuan Darah by kode
router.get('/:kode', async (req, res) => {
  const httpResponse = await getKelasTujuanDarahByKodeService(req.params.kode);
  return handleHTTPResponse(res, httpResponse);
});

// Update Kelas Tujuan Darah
router.put(
  '/:kode',
  validatePayloadMiddleware(updateKelasTujuanDarahModelValidator),
  async (req, res) => {
    const httpResponse = await updateKelasTujuanDarahService(req.params.kode, req.body);
    return handleHTTPResponse(res, httpResponse);
  }
);

// Delete Kelas Tujuan Darah
router.delete('/:kode', async (req, res) => {
  const httpResponse = await deleteKelasTujuanDarahService(req.params.kode);
  return handleHTTPResponse(res, httpResponse);
});

export default router;
