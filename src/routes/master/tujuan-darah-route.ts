import { handleHTTPResponse } from '@/libs/http';
import { mustAuthMiddleware } from '@/middlewares/auth-middleware';
import { validatePayloadMiddleware } from '@/middlewares/validator-middleware';
import { paginationQueryValidator } from '@/models/common/pagination-model';
import {
  createTujuanDarahModelValidator,
  updateTujuanDarahModelValidator
} from '@/models/http/master/tujuan-darah-model';
import {
  createTujuanDarahService,
  deleteTujuanDarahService,
  getAllTujuanDarahService,
  getTujuanDarahByKodeService,
  updateTujuanDarahService
} from '@/services/master/tujuan-darah-service';
import { Router } from 'express';

const router = Router();

router.use(mustAuthMiddleware);

// Create Tujuan Darah
router.post('/', validatePayloadMiddleware(createTujuanDarahModelValidator), async (req, res) => {
  const httpResponse = await createTujuanDarahService(req.body);
  return handleHTTPResponse(res, httpResponse);
});

// Get all Tujuan Darah with pagination
router.get('/', validatePayloadMiddleware(paginationQueryValidator, 'query'), async (req, res) => {
  const httpResponse = await getAllTujuanDarahService(req.query as any);
  return handleHTTPResponse(res, httpResponse);
});

// Get Tujuan Darah by kode
router.get('/:kode', async (req, res) => {
  const httpResponse = await getTujuanDarahByKodeService(req.params.kode);
  return handleHTTPResponse(res, httpResponse);
});

// Update Tujuan Darah
router.put(
  '/:kode',
  validatePayloadMiddleware(updateTujuanDarahModelValidator),
  async (req, res) => {
    const httpResponse = await updateTujuanDarahService(req.params.kode, req.body);
    return handleHTTPResponse(res, httpResponse);
  }
);

// Delete Tujuan Darah
router.delete('/:kode', async (req, res) => {
  const httpResponse = await deleteTujuanDarahService(req.params.kode);
  return handleHTTPResponse(res, httpResponse);
});

export default router;
