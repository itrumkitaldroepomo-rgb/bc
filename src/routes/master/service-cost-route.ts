import { handleHTTPResponse } from '@/libs/http';
import { mustAuthMiddleware } from '@/middlewares/auth-middleware';
import { validatePayloadMiddleware } from '@/middlewares/validator-middleware';
import { paginationQueryValidator } from '@/models/common/pagination-model';
import {
  createServiceCostModelValidator,
  updateServiceCostModelValidator
} from '@/models/http/master/service-cost-model';
import {
  createServiceCostService,
  deleteServiceCostService,
  getAllServiceCostService,
  getServiceCostByKodeService,
  updateServiceCostService
} from '@/services/master/service-cost-service';
import { Router } from 'express';

const router = Router();

router.use(mustAuthMiddleware);

// Create Service Cost
router.post('/', validatePayloadMiddleware(createServiceCostModelValidator), async (req, res) => {
  const httpResponse = await createServiceCostService(req.body);
  return handleHTTPResponse(res, httpResponse);
});

// Get all Service Cost with pagination
router.get('/', validatePayloadMiddleware(paginationQueryValidator, 'query'), async (req, res) => {
  const httpResponse = await getAllServiceCostService(req.query as any);
  return handleHTTPResponse(res, httpResponse);
});

// Get Service Cost by kode
router.get('/:kode', async (req, res) => {
  const httpResponse = await getServiceCostByKodeService(req.params.kode);
  return handleHTTPResponse(res, httpResponse);
});

// Update Service Cost
router.put(
  '/:kode',
  validatePayloadMiddleware(updateServiceCostModelValidator),
  async (req, res) => {
    const httpResponse = await updateServiceCostService(req.params.kode, req.body);
    return handleHTTPResponse(res, httpResponse);
  }
);

// Delete Service Cost
router.delete('/:kode', async (req, res) => {
  const httpResponse = await deleteServiceCostService(req.params.kode);
  return handleHTTPResponse(res, httpResponse);
});

export default router;
