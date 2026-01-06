import { handleHTTPResponse } from '@/libs/http';
import { mustAuthMiddleware } from '@/middlewares/auth-middleware';
import { validatePayloadMiddleware } from '@/middlewares/validator-middleware';
import { paginationQueryValidator } from '@/models/common/pagination-model';
import {
  createReagenSerologiModelValidator,
  updateReagenSerologiModelValidator
} from '@/models/http/master/reagen-serologi-model';
import {
  createReagenSerologiService,
  deleteReagenSerologiService,
  getAllReagenSerologiService,
  getReagenSerologiByKodeService,
  updateReagenSerologiService
} from '@/services/master/reagen-serologi-service';
import { Router } from 'express';

const router = Router();

router.use(mustAuthMiddleware);

// Create Reagen Serologi
router.post(
  '/',
  validatePayloadMiddleware(createReagenSerologiModelValidator),
  async (req, res) => {
    const httpResponse = await createReagenSerologiService(req.body);
    return handleHTTPResponse(res, httpResponse);
  }
);

// Get all Reagen Serologi with pagination
router.get('/', validatePayloadMiddleware(paginationQueryValidator, 'query'), async (req, res) => {
  const httpResponse = await getAllReagenSerologiService(req.query as any);
  return handleHTTPResponse(res, httpResponse);
});

// Get Reagen Serologi by kode
router.get('/:kode', async (req, res) => {
  const httpResponse = await getReagenSerologiByKodeService(req.params.kode);
  return handleHTTPResponse(res, httpResponse);
});

// Update Reagen Serologi
router.put(
  '/:kode',
  validatePayloadMiddleware(updateReagenSerologiModelValidator),
  async (req, res) => {
    const httpResponse = await updateReagenSerologiService(req.params.kode, req.body);
    return handleHTTPResponse(res, httpResponse);
  }
);

// Delete Reagen Serologi
router.delete('/:kode', async (req, res) => {
  const httpResponse = await deleteReagenSerologiService(req.params.kode);
  return handleHTTPResponse(res, httpResponse);
});

export default router;
