import { handleHTTPResponse } from '@/libs/http';
import { mustAuthMiddleware } from '@/middlewares/auth-middleware';
import { validatePayloadMiddleware } from '@/middlewares/validator-middleware';
import { paginationQueryValidator } from '@/models/common/pagination-model';
import {
  createMetodeSerologiModelValidator,
  updateMetodeSerologiModelValidator
} from '@/models/http/master/metode-serologi-model';
import {
  createMetodeSerologiService,
  deleteMetodeSerologiService,
  getAllMetodeSerologiService,
  getMetodeSerologiByKodeService,
  updateMetodeSerologiService
} from '@/services/master/metode-serologi-service';
import { Router } from 'express';

const router = Router();

router.use(mustAuthMiddleware);

// Create Metode Serologi
router.post(
  '/',
  validatePayloadMiddleware(createMetodeSerologiModelValidator),
  async (req, res) => {
    const httpResponse = await createMetodeSerologiService(req.body);
    return handleHTTPResponse(res, httpResponse);
  }
);

// Get all Metode Serologi with pagination
router.get('/', validatePayloadMiddleware(paginationQueryValidator, 'query'), async (req, res) => {
  const httpResponse = await getAllMetodeSerologiService(req.query as any);
  return handleHTTPResponse(res, httpResponse);
});

// Get Metode Serologi by kode
router.get('/:kode', async (req, res) => {
  const httpResponse = await getMetodeSerologiByKodeService(req.params.kode);
  return handleHTTPResponse(res, httpResponse);
});

// Update Metode Serologi
router.put(
  '/:kode',
  validatePayloadMiddleware(updateMetodeSerologiModelValidator),
  async (req, res) => {
    const httpResponse = await updateMetodeSerologiService(req.params.kode, req.body);
    return handleHTTPResponse(res, httpResponse);
  }
);

// Delete Metode Serologi
router.delete('/:kode', async (req, res) => {
  const httpResponse = await deleteMetodeSerologiService(req.params.kode);
  return handleHTTPResponse(res, httpResponse);
});

export default router;
