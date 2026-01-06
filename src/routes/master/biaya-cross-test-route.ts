import { handleHTTPResponse } from '@/libs/http';
import { mustAuthMiddleware } from '@/middlewares/auth-middleware';
import { validatePayloadMiddleware } from '@/middlewares/validator-middleware';
import { updateBiayaCrossTestModelValidator } from '@/models/http/master/biaya-cross-test-model';
import {
  getBiayaCrossTestByKodeService,
  updateBiayaCrossTestService
} from '@/services/master/biaya-cross-test-service';
import { Router } from 'express';

const router = Router();
router.use(mustAuthMiddleware);

// Get Biaya Cross Test by optional kode
router.get('/', async (_req, res) => {
  const httpResponse = await getBiayaCrossTestByKodeService();
  return handleHTTPResponse(res, httpResponse);
});

// Update Biaya Cross Test
router.put('/', validatePayloadMiddleware(updateBiayaCrossTestModelValidator), async (req, res) => {
  const httpResponse = await updateBiayaCrossTestService(req.body);
  return handleHTTPResponse(res, httpResponse);
});

export default router;
