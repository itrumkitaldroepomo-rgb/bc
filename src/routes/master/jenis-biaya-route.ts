import { handleHTTPResponse } from '@/libs/http';
import { mustAuthMiddleware } from '@/middlewares/auth-middleware';
import { validatePayloadMiddleware } from '@/middlewares/validator-middleware';
import { paginationQueryValidator } from '@/models/common/pagination-model';
import {
  createJenisBiayaModelValidator,
  updateJenisBiayaModelValidator
} from '@/models/http/master/jenis-biaya-model';
import {
  createJenisBiayaService,
  deleteJenisBiayaService,
  getAllJenisBiayaService,
  getJenisBiayaByKodeService,
  updateJenisBiayaService
} from '@/services/master/jenis-biaya-service';
import { Router } from 'express';

const router = Router();

router.use(mustAuthMiddleware);

// Create Jenis Biaya
router.post('/', validatePayloadMiddleware(createJenisBiayaModelValidator), async (req, res) => {
  const httpResponse = await createJenisBiayaService(req.body);
  return handleHTTPResponse(res, httpResponse);
});

// Get all Jenis Biaya with pagination
router.get('/', validatePayloadMiddleware(paginationQueryValidator, 'query'), async (req, res) => {
  const httpResponse = await getAllJenisBiayaService(req.query as any);
  return handleHTTPResponse(res, httpResponse);
});

// Get Jenis Biaya by kode
router.get('/:kode', async (req, res) => {
  const httpResponse = await getJenisBiayaByKodeService(req.params.kode);
  return handleHTTPResponse(res, httpResponse);
});

// Update Jenis Biaya
router.put(
  '/:kode',
  validatePayloadMiddleware(updateJenisBiayaModelValidator),
  async (req, res) => {
    const httpResponse = await updateJenisBiayaService(req.params.kode, req.body);
    return handleHTTPResponse(res, httpResponse);
  }
);

// Delete Jenis Biaya
router.delete('/:kode', async (req, res) => {
  const httpResponse = await deleteJenisBiayaService(req.params.kode);
  return handleHTTPResponse(res, httpResponse);
});

export default router;
