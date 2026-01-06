import { handleHTTPResponse } from '@/libs/http';
import { mustAuthMiddleware } from '@/middlewares/auth-middleware';
import { validatePayloadMiddleware } from '@/middlewares/validator-middleware';
import { paginationQueryValidator } from '@/models/common/pagination-model';
import {
  createJenisDarahModelValidator,
  updateJenisDarahModelValidator
} from '@/models/http/master/jenis-darah-model';
import {
  createJenisDarahService,
  deleteJenisDarahService,
  getAllJenisDarahService,
  getJenisDarahByKodeService,
  updateJenisDarahService
} from '@/services/master/jenis-darah-service';
import { Router } from 'express';

const router = Router();

router.use(mustAuthMiddleware);

// Create Jenis Darah
router.post('/', validatePayloadMiddleware(createJenisDarahModelValidator), async (req, res) => {
  const httpResponse = await createJenisDarahService(req.body);
  return handleHTTPResponse(res, httpResponse);
});

// Get all Jenis Darah with pagination
router.get('/', validatePayloadMiddleware(paginationQueryValidator, 'query'), async (req, res) => {
  const httpResponse = await getAllJenisDarahService(req.query as any);
  return handleHTTPResponse(res, httpResponse);
});

// Get Jenis Darah by kode
router.get('/:kode', async (req, res) => {
  const httpResponse = await getJenisDarahByKodeService(req.params.kode);
  return handleHTTPResponse(res, httpResponse);
});

// Update Jenis Darah
router.put(
  '/:kode',
  validatePayloadMiddleware(updateJenisDarahModelValidator),
  async (req, res) => {
    const httpResponse = await updateJenisDarahService(req.params.kode, req.body);
    return handleHTTPResponse(res, httpResponse);
  }
);

// Delete Jenis Darah
router.delete('/:kode', async (req, res) => {
  const httpResponse = await deleteJenisDarahService(req.params.kode);
  return handleHTTPResponse(res, httpResponse);
});

export default router;
